def answer(now, roll, opening, came, promises):
    """came: message number -> (roll, text, start); promises: all (last, until) of this site."""
    if now < opening:
        return "wait"
    good = [last for last, until in promises if until > now]
    if not any(all(no in came for no in range(1, last + 1)) for last in good):
        return "origin"
    fits = sorted((start, no, text) for no, (r, text, start) in came.items() if r == roll and start <= now)
    return fits[-1][2] if fits else "unknown"


q = int(input())
sites, opening = map(int, input().split())
written = []
came = [{} for _ in range(sites + 1)]
promises = [[] for _ in range(sites + 1)]
for _ in range(q - 1):
    w = input().split()
    if w[0] == "write":
        written.append((int(w[1]), w[2], int(w[3])))
    elif w[0] == "bring":
        came[int(w[1])][int(w[2])] = written[int(w[2]) - 1]
    elif w[0] == "promise":
        promises[int(w[1])].append((int(w[2]), int(w[3])))
    else:
        s = int(w[2])
        print(answer(int(w[1]), int(w[3]), opening, came[s], promises[s]))
