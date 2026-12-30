def fits(rows, total, services, name):
    """Could a page of `name` start? Count the workers one by one."""
    on = {s: sum(1 for r in rows if r[1] == s and r[2] == "run") for s in services}
    if on[name] + 1 > services[name][1]:
        return False
    on[name] += 1
    idle = total - sum(on.values())
    for s in services:
        while on[s] < services[s][0]:
            on[s] += 1
            idle -= 1
    return idle >= 0


q = int(input())
total, s = [int(x) for x in input().split()]
services = {}
for _ in range(s):
    name, *numbers = input().split()
    services[name] = [int(x) for x in numbers]
rows = []  # [page, service, status], in order of arrival
for _ in range(q - 1 - s):
    words = input().split()
    if words[0] == "new":
        page, name = words[1:]
        if fits(rows, total, services, name):
            status = "run"
        elif sum(1 for r in rows if r[1] == name and r[2] == "wait") < services[name][2]:
            status = "wait"
        else:
            status = "refused"
        rows.append([page, name, status])
        print(page, status)
        continue
    row = [r for r in rows if r[0] == words[1]][0]
    if row[2] == "refused":
        continue
    was, row[2] = row[2], "over"
    if was == "wait":
        print(row[0], "left")
        continue
    for r in rows:
        if r[2] == "wait" and fits(rows, total, services, r[1]):
            r[2] = "run"
            print(row[0], "done", r[0])
            break
    else:
        print(row[0], "done")
