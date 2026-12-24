import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(data[0])]
    rows.sort(key=lambda r: r[1])
    walk = [i for i, r in enumerate(rows) if r[2] == 0]
    best = -1
    for mask in range(1 << len(walk)):
        out = {walk[j] for j in range(len(walk)) if not mask >> j & 1}
        used = 0
        for i, (t, d, b) in enumerate(rows):
            if i in out:
                continue
            used += t
            if used > d:
                break
        else:
            best = max(best, len(walk) - len(out))
    print(best)


main()
