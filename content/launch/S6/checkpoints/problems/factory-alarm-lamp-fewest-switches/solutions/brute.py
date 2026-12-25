import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [int(x) for x in data[1:n]]
    kind = data[n]
    switches = [i for i in range(n) if kind[i] in "01"]

    def lamp(mask):
        value = [0] * n
        got = [[] for _ in range(n)]
        for i in range(n - 1, -1, -1):
            if kind[i] in "01":
                value[i] = int(kind[i]) ^ (mask >> switches.index(i) & 1)
            elif kind[i] == "A":
                value[i] = int(all(got[i]))
            else:
                value[i] = int(any(got[i]))
            if i:
                got[up[i - 1] - 1].append(value[i])
        return value[0]

    now = lamp(0)
    flips = min(bin(m).count("1") for m in range(1 << len(switches)) if lamp(m) != now)
    print(now, flips)


main()
