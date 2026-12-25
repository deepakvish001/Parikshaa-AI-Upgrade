import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:n + 1]]
    order = {speed: rank for rank, speed in enumerate(sorted(set(s)))}
    f = [0] * len(order)
    mod = 1000000007
    for speed in s:
        at = order[speed]
        below = 0
        for m in range(at):
            below += f[m]
        for m in range(at, len(f)):
            f[m] = f[m] * 2 % mod
        f[at] = (f[at] + speed * (1 + below)) % mod
    print(sum(f) % mod)


main()
