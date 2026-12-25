import sys


def split_shifts(n, rows):
    # rows[i][j] is "1" when i and j are partners. Return a string of 0 and 1.
    near_of = [[j for j in range(n) if rows[i][j] == "1"] for i in range(n)]
    shift = [0] * n
    for _ in range(4):
        for i in range(n):
            if sum(shift[j] == shift[i] for j in near_of[i]) % 2:
                shift[i] ^= 1
    return "".join(map(str, shift))
    adj = [int(row[::-1], 2) for row in rows]
    odd = 0
    for i in range(n):
        if rows[i].count("1") % 2:
            odd |= 1 << i
    gone = []
    removed = []
    while odd:
        v = (odd & -odd).bit_length() - 1
        near = adj[v]
        rest = near
        while rest:
            low = rest & -rest
            u = low.bit_length() - 1
            adj[u] ^= (near ^ low) | (1 << v)
            rest ^= low
        odd = (odd ^ near) & ~(1 << v)
        gone.append(v)  # viz: peel
        removed.append(near)
    side = [0] * n
    ones = 0
    for k in range(len(gone) - 1, -1, -1):
        v, near = gone[k], removed[k]
        if bin(near & ones).count("1") % 2 == 0:
            side[v] = 1  # viz: put
            ones |= 1 << v
        else:
            side[v] = 0  # viz: other
    return "".join(map(str, side))


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(split_shifts(n, data[1:]))


main()
