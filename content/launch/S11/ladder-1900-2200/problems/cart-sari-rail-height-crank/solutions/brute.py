import sys


def main():
    data = sys.stdin.read().split()
    n, m, up, down = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    ways = []
    for i in range(m):
        a, b, length, h = (int(x) for x in data[4 + 4 * i:8 + 4 * i])
        ways.append((a, b, length, h))
        ways.append((b, a, length, h))
    if n == 1:
        print(0)
        return
    big = 10**30
    best = [length if a == 1 else big for a, b, length, h in ways]
    changed = True
    while changed:
        changed = False
        for i, (a, b, length, h) in enumerate(ways):
            if best[i] >= big:
                continue
            for j, (c, d, other, g) in enumerate(ways):
                if c == b:
                    turn = (g - h) * up if g > h else (h - g) * down
                    if best[i] + turn + other < best[j]:
                        best[j] = best[i] + turn + other
                        changed = True
    answer = min([best[i] for i, w in enumerate(ways) if w[1] == n], default=big)
    print(-1 if answer >= big else answer)


main()
