import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    blocks = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    there = [True] * n
    for b in data[2 + 3 * n:2 + 3 * n + q]:
        if not there[b - 1]:
            print(-1)
            continue
        there[b - 1] = False
        total = 0
        changed = True
        while changed:
            changed = False
            for i in range(n):
                h, l, r = blocks[i]
                if not there[i] or h == 1:
                    continue
                parts = [(max(l, x), min(r, y)) for k, (g, x, y) in enumerate(blocks)
                         if there[k] and g == h - 1 and min(r, y) > max(l, x)]
                if not parts or not 2 * min(p[0] for p in parts) <= l + r <= 2 * max(p[1] for p in parts):
                    there[i] = False
                    total += 1
                    changed = True
        print(total)


main()
