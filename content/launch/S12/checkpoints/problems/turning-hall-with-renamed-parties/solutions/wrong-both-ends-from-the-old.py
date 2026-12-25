import sys


def hall_turns(c, seats, changes):
    # Return a list with one (d, t) after every change (l, r, v), seats counted from 1.
    n = len(seats)
    diff = [(seats[(i + 1) % n] - seats[i]) % c for i in range(n)]
    primes, m, p = [], n, 2
    while p * p <= m:
        if m % p == 0:
            primes.append(p)
            while m % p == 0:
                m //= p
        p += 1
    if m > 1:
        primes.append(m)
    lengths = []
    for p in primes:
        d = n
        while d % p == 0:
            d //= p
            lengths.append(d)
    lengths = sorted(set(lengths))
    bad = {}
    for d in lengths:
        bad[d] = sum(1 for i in range(n) if diff[i] != diff[(i + d) % n])
    tree = [0] * (n + 1)  # Fenwick tree over diff
    for i in range(1, n + 1):
        tree[i] += diff[i - 1]
        if i + (i & -i) <= n:
            tree[i + (i & -i)] += tree[i]
    out = []
    for l, r, v in changes:
        before = list(((l - 2) % n, r - 1))
        kept = [diff[x] for x in before]
        for side, (j, step) in enumerate((((l - 2) % n, v), (r - 1, c - v))):
            old = kept[side]
            new = (old + step) % c
            for d in lengths:
                a = diff[(j + d) % n]
                b = diff[(j - d) % n]
                bad[d] += (a != new) - (a != old) + (b != new) - (b != old)  # viz: fix
            diff[j] = new
            i = j + 1
            while i <= n:
                tree[i] += new - old
                i += i & -i
        best = n
        for p in primes:
            d = n
            while d % p == 0 and bad[d // p] == 0:
                d //= p
                best //= p
        t, i = 0, best if best < n else 0
        while i:
            t += tree[i]
            i &= i - 1
        out.append((best, t % c))  # viz: answer
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, c = data[:3]
    seats = data[3:3 + n]
    rest = data[3 + n:]
    changes = [(rest[3 * i], rest[3 * i + 1], rest[3 * i + 2]) for i in range(q)]
    for d, t in hall_turns(c, seats, changes):
        print(d, t)


main()
