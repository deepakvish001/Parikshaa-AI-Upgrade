import sys


def run_gears(m, gears, jobs):
    # jobs holds tuples (1, i, e) or (2, l, r, x). Return the answers of the type 2 jobs.
    phi, rest, p = m, m, 2
    while p * p <= rest:
        if rest % p == 0:
            while rest % p == 0:
                rest //= p
            phi -= phi // p
        p += 1
    if rest > 1:
        phi -= phi // rest

    def cut(v):
        return v if v < phi else v % phi + phi

    size = 1
    while size < len(gears):
        size *= 2
    tree = [cut(1)] * (2 * size)
    for i, e in enumerate(gears):
        tree[size + i] = cut(e)
    for i in range(size - 1, 0, -1):
        tree[i] = cut(tree[2 * i] * tree[2 * i + 1])  # viz: build
    out = []
    for job in jobs:
        if job[0] == 1:
            i = size + job[1] - 1
            tree[i] = cut(job[2])
            while i > 1:
                i //= 2
                tree[i] = cut(tree[2 * i] * tree[2 * i + 1])  # viz: change
        else:
            lo, hi, power = size + job[1] - 1, size + job[2], cut(1)
            while lo < hi:
                if lo & 1:
                    power = cut(power * tree[lo])
                    lo += 1
                if hi & 1:
                    hi -= 1
                    power = cut(power * tree[hi])
                lo //= 2
                hi //= 2
            out.append(pow(job[3], power, m))  # viz: ask
    return out


def main():
    data = iter(int(x) for x in sys.stdin.read().split())
    m, n, q = next(data), next(data), next(data)
    gears = [next(data) for _ in range(n)]
    jobs = []
    for _ in range(q):
        if next(data) == 1:
            jobs.append((1, next(data), next(data)))
        else:
            jobs.append((2, next(data), next(data), next(data)))
    for value in run_gears(m, gears, jobs):
        print(value)


main()
