import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    rows = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    changes = data[2 + 3 * n:]
    done = [0] * (1 << n)
    rolled = [0] * (1 << n)
    for mask in range(1, 1 << n):
        done[mask] = 10**18
        for i in range(n):
            if mask >> i & 1:
                rest = mask ^ (1 << i)
                a, r, b = rows[i]
                rolled[mask] = rolled[rest] + a
                done[mask] = min(done[mask], max(done[rest], rolled[rest] + a + r) + b)
    mask = 0
    for c in changes:
        mask ^= 1 << (c - 1)
        print(done[mask])


main()
