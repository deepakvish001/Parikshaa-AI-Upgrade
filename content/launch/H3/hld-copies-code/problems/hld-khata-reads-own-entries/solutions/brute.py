q = int(input())
n, quiet = [int(x) for x in input().split()]
past, chosen, writes = [], [], 0
for _ in range(q - 1):
    w = input().split()
    now = int(w[1])
    if w[0] == "write":
        writes += 1
        past.append(("write", w[2], writes, now))
    elif w[0] == "report":
        past.append(("report", int(w[2]), int(w[3]), now))
    else:
        need = max([0] + [e[2] for e in past if e[0] == "write" and e[1] == w[2]])
        fit = []
        for r in range(1, n + 1):
            messages = [e for e in past if e[0] == "report" and e[1] == r]
            if any(e[2] >= need for e in messages) and any(now - e[3] <= quiet for e in messages):
                fit.append((chosen.count(r), r))
        if fit:
            chosen.append(sorted(fit)[0][1])
            print(w[2], "replica", chosen[-1])
        else:
            print(w[2], "primary")
