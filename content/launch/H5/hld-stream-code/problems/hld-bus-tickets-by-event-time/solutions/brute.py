def mark(lines, feeds, late):
    """The mark after these lines; None when there is none yet."""
    gone = {w[1] for w in lines if w[0] == "close"}
    if len(gone) == feeds:
        return 10 ** 9
    tops = []
    for f in range(feeds):
        if f not in gone:
            times = [w[3] for w in lines if w[0] == "sale" and w[1] == f]
            if not times:
                return None
            tops.append(max(times))
    return min(tops) - late


q = int(input())
feeds, size, late = [int(x) for x in input().split()]
lines, taken, printed, now = [], [], set(), None
for i in range(1, q):
    w = input().split()
    w = [w[0]] + [int(x) for x in w[1:]]
    if w[0] == "sale":
        if now is not None and (w[3] // size + 1) * size <= now:
            print(i, "late")
        else:
            taken.append((w[3] // size * size, w[2]))
    lines.append(w)
    now = mark(lines, feeds, late)
    if now is not None:
        for pair in sorted(set(taken) - printed):
            if pair[0] + size <= now:
                print(i, "final", *pair, taken.count(pair))
                printed.add(pair)
