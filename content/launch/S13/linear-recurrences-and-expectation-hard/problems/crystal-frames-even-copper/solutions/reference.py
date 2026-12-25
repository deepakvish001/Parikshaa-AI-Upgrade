import sys


MOD = 998244353


def even_copper_frames(n, d, rods):
    # rods is a list of (u, v, c), c = 1 for copper. Return the count modulo MOD.
    def weighted_frames(copper):
        # the sum over all frames of copper^(number of copper rods)
        size = n - 1  # the last atom is left out
        width = 2 * d + 1
        band = [[0] * width for _ in range(n)]  # band[r][j - r + d] is the entry (r, j)
        for u, v, c in rods:
            w = copper if c else 1
            band[u - 1][d] += w
            band[v - 1][d] += w
            if v < n:
                band[u - 1][d + v - u] -= w
                band[v - 1][d + u - v] -= w
        # rows that can still have a number in the current column, all cut to start there
        active = [band[r][d - r :] + [0] * (d - r) for r in range(min(d, size))]
        result = 1
        for col in range(size):
            if col + d < size:
                active.append(band[col + d])
            at = 0
            while at < len(active) and active[at][0] % MOD == 0:
                at += 1
            if at == len(active):
                return 0
            if at > 0:
                active[0], active[at] = active[at], active[0]
                result = -result
            top = active.pop(0)
            inverse = pow(top[0], MOD - 2, MOD)
            for i, row in enumerate(active):
                f = row[0] * inverse % MOD
                if f:
                    row = [(a - f * b) % MOD for a, b in zip(row, top)]
                active[i] = row[1:] + [0]
            result = result * top[0] % MOD  # viz: column
        return result

    return (weighted_frames(1) + weighted_frames(-1)) * (MOD + 1) // 2 % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[:3]
    rods = list(zip(data[3::3], data[4::3], data[5::3]))
    print(even_copper_frames(n, d, rods))


main()
