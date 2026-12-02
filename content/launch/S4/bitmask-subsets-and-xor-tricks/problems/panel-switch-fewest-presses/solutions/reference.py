import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    s = [int(x) for x in data[3:3 + n]]
    idx = {1 << j: j for j in range(n)}   # lowest bit -> switch number
    N = 1 << n
    xr = [0] * N   # xr[mask] = lights flipped by the switches in mask
    pc = [0] * N   # pc[mask] = number of switches in mask
    best = [-1] * (1 << m)   # best[x] = fewest switches that give pattern x, -1 if none
    best[0] = 0   # pressing nothing gives the all-off pattern
    for mask in range(1, N):
        low = mask & -mask
        prev = mask ^ low
        xr[mask] = xr[prev] ^ s[idx[low]]   # viz: subset
        pc[mask] = pc[prev] + 1
        x = xr[mask]
        if best[x] < 0 or pc[mask] < best[x]:
            best[x] = pc[mask]
    out = [best[int(t)] for t in data[3 + n:3 + n + q]]
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
