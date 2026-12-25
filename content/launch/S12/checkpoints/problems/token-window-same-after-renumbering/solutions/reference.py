import sys


def mth_token(k, m):
    # Return the m-th lucky token for k, or -1.
    if k % 9:
        return -1
    add = [k // 10**i % 10 for i in range(17)]
    need = sum(add) // 9
    cap = 2 * 10**12
    ways = [[[0] * 19 for _ in range(2)]]
    ways[0][0][0] = 1
    for i in range(17):
        row = [[0] * 19 for _ in range(2)]
        for inward in range(2):
            high = add[i] + inward
            for out, choices in ((0, 10 - high), (1, high)):
                for c in range(19 - out):
                    row[out][c + out] = min(cap, row[out][c + out] + ways[i][inward][c] * choices)
        ways.append(row)
    want = {0: need}
    x = 0
    for i in range(16, -1, -1):
        for d in range(10):
            below = {}
            for inward in range(2):
                out = 1 if d + add[i] + inward >= 10 else 0
                if out in want and want[out] >= out:
                    below[inward] = want[out] - out
            found = sum(ways[i][inward][c] for inward, c in below.items())
            if m <= found:
                break
            m -= found
        x = x * 10 + d
        want = below
    return x


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        k = data[1 + 2 * i]
        x = mth_token(k, data[2 + 2 * i])
        print(x)  # viz: ask


main()
