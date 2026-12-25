import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    dishes = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    answer = 0
    for ready in range(-1, n):
        base = 0 if ready < 0 else dishes[ready][0]
        rest = [x for i, x in enumerate(dishes) if i != ready]
        m = len(rest)
        best = [0] * (1 << m)
        used = [0] * (1 << m)
        for mask in range(1, 1 << m):
            low = (mask & -mask).bit_length() - 1
            used[mask] = used[mask & (mask - 1)] + rest[low][2]
            if used[mask] > limit:
                best[mask] = None
                continue
            top = None
            for i in range(m):
                if mask >> i & 1:
                    v, d, t = rest[i]
                    got = best[mask ^ (1 << i)] + v - d * used[mask]
                    if top is None or got > top:
                        top = got
            best[mask] = top
        answer = max(answer, base + max(x for x in best if x is not None))
    print(answer)


main()
