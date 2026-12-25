import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, m, a, b, k = data[1 + 5 * q:6 + 5 * q]
        if k > max(0, n - a + 1) * max(0, m - b + 1):
            print(-1)
            continue
        states = {((), 0): (0, ())}
        for i in range(n):
            after = {}
            for (last, done), (used, rows) in states.items():
                for row in range(1 << m):
                    total = done
                    if len(last) == a - 1:
                        both = row
                        for other in last:
                            both &= other
                        for j in range(m - b + 1):
                            total += both >> j & ((1 << b) - 1) == (1 << b) - 1
                    if total > k or k - total > max(0, n - max(i, a - 2) - 1) * max(0, m - b + 1):
                        continue
                    keep = (last + (row,))[max(0, len(last) + 2 - a):] if a > 1 else ()
                    cost = used + bin(row).count("1")
                    key = (keep, total)
                    if key not in after or cost < after[key][0]:
                        after[key] = (cost, rows + (row,))
            states = after
        best = min(value for (last, done), value in states.items() if done == k)
        for row in best[1]:
            print("".join("#" if row >> j & 1 else "." for j in range(m)))


main()
