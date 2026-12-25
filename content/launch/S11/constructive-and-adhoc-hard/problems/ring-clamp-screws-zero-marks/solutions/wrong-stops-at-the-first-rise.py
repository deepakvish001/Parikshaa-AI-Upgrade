import sys


def screw_turns(n, m, a):
    # Return the n counts of turns (pair i = screws i and i+1), fewest in total, or [] if impossible.
    c = [0] * n
    c[0] = -a[0] % m
    for i in range(1, n):
        c[i] = (-a[i] - c[i - 1]) % m  # viz: chain
    if n % 2 == 0:
        if c[n - 1] != 0:
            return []
        up = sorted(c[0::2])
        down = sorted(m - v for v in c[1::2] if v)
        t, best, p = 0, 0, 0
        for j, x in enumerate(down):
            while p < len(up) and up[p] < x:
                p += 1
            if p - j - 1 < best:  # viz: try
                best, t = p - j - 1, x
            else:
                break
    else:
        roots = [v // 2 for v in (c[n - 1], c[n - 1] + m) if v % 2 == 0]
        if not roots:
            return []
        t = min(roots, key=lambda r: sum((c[i] - r if i % 2 == 0 else c[i] + r) % m for i in range(n)))
    return [(c[i] - t if i % 2 == 0 else c[i] + t) % m for i in range(n)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, m = data[at:at + 2]
        a = data[at + 2:at + 2 + n]
        at += 2 + n
        x = screw_turns(n, m, a)
        print(" ".join(map(str, x)) if x else "-1")


main()
