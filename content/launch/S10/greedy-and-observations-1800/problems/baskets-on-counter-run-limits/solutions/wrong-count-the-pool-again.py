import sys


def build_row(c, lim):
    # Return one valid row as a list of kind numbers 1..m, or [] when none exists.
    m = len(c)
    left = c[:]
    total = sum(c)
    for i in range(m):
        if left[i] > lim[i] * (total - left[i] + 1):
            return []
    row, last, run = [], -1, 0
    pool = [x for x in range(m) for _ in range(c[x])]
    while total:
        left = [pool.count(x) for x in range(m)]
        for x in range(m):
            if not left[x] or (x == last and run == lim[x]):
                continue
            now = run + 1 if x == last else 1
            left[x] -= 1
            total -= 1
            for i in range(m):
                room = lim[i] * (total - left[i] + 1) - (now if i == x else 0)
                if left[i] > room:
                    break
            else:
                row.append(x + 1)
                pool.remove(x)
                last, run = x, now
                break
            left[x] += 1
            total += 1
    return row


def main():
    v = list(map(int, sys.stdin.read().split()))
    m = v[0]
    row = build_row(v[1:1 + m], v[1 + m:1 + 2 * m])
    print(" ".join(map(str, row)) if row else -1)


main()
