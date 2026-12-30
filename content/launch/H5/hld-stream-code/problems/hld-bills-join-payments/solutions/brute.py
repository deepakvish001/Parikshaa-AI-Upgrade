def is_pair(bill, pay):
    return bill[2] == pay[2] and -before <= pay[1] - bill[1] <= after


q = int(input())
before, after, late = [int(x) for x in input().split()]
events = []
for _ in range(q - 1):
    kind, time, phone, name = input().split()
    new = (kind, int(time), phone, name)
    if events and new[1] < max(e[1] for e in events) - late:
        print(name, "late")
        continue
    found = [e for e in events if e[0] != kind and (is_pair(new, e) if kind == "bill" else is_pair(e, new))]
    found.sort(key=lambda e: e[1])
    events.append(new)
    mark = max(e[1] for e in events) - late
    useful = sum((e[1] + after if e[0] == "bill" else e[1] + before) >= mark for e in events)
    print(name, "pairs", " ".join(e[3] for e in found) or "-", "held", useful)
