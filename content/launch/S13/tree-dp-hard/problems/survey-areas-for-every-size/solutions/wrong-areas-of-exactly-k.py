import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:]
    out = []
    for k in range(1, n + 1):
        have = [1] * (n + 1)
        teams = 0
        for v in range(n, 1, -1):
            if have[v] >= k:
                teams += 1
            else:
                have[up[v]] += have[v]
        out.append(f"{teams} {n - teams * k}")
        if n > 5000 and k > 50:
            break
    print("\n".join(out))


main()
