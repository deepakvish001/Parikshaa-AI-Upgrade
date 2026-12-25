import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    known = {}

    def solve(n):
        pairs = [(i, j) for j in range(n) for i in range(j)]
        plans = {}
        for mask in range(1 << len(pairs)):
            out = [0] * n
            for b, (i, j) in enumerate(pairs):
                if mask >> b & 1:
                    out[i] |= 1 << j
                else:
                    out[j] |= 1 << i
            chiefs = 0
            for v in range(n):
                reach = out[v] | 1 << v
                for u in range(n):
                    if out[v] >> u & 1:
                        reach |= out[u]
                chiefs += reach == (1 << n) - 1
            if chiefs not in plans:
                plans[chiefs] = ["".join("1" if out[i] >> j & 1 else "0" for j in range(n)) for i in range(n)]
        return plans

    for c in range(data[0]):
        n, k = data[1 + 2 * c], data[2 + 2 * c]
        if n not in known:
            known[n] = solve(n)
        if k in known[n]:
            print("YES")
            print("\n".join(known[n][k]))
        else:
            print("NO")


main()
