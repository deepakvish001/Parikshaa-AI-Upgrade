import sys


def main():
    t = sys.stdin.read().split()
    limit, q = int(t[0]), int(t[1])
    ends = [1, 2]
    score = wk = legal = 0
    free = False
    i = 2
    for _ in range(q):
        c = t[i]
        i += 1
        r = 0
        if c != "out":
            r = int(t[i])
            i += 1
        if wk == limit:
            continue
        counts = c in ("run", "out")
        if c != "out":
            score += r + (0 if c == "run" else 1)
            if r % 2:
                ends.reverse()
        elif not free:
            wk += 1
            ends[0] = wk + 2
        if c == "noball":
            free = True
        if counts:
            free = False
            legal += 1
            if legal % 6 == 0 and wk < limit:
                ends.reverse()
                print(f"over {legal // 6}: {score}/{wk}, {ends[0]} on strike")
    tail = "closed" if wk == limit else f"{ends[0]} on strike"
    print(f"{score}/{wk} in {legal // 6}.{legal % 6}, {tail}")


main()
