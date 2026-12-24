import sys


def main():
    data = sys.stdin.read().split()
    level = {}
    out = []
    for token in data[1:]:
        t = int(token)
        if t in level:
            out.append(0)
            continue
        lower = [s for s in level if s < t]
        upper = [s for s in level if s > t]
        best = 0
        if lower:
            best = level[max(lower)]
        if upper:
            best = max(best, level[min(upper)])
        level[t] = best + 1
        out.append(best + 1)
    print(*out)


main()
