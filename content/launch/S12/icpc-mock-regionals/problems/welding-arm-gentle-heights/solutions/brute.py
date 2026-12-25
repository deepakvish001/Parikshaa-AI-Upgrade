import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, U, D = data[:3]
    a = data[3:]
    if max(a) <= 60:
        heights = list(range(max(a) + 1))
    else:
        heights = sorted({x + i * U - j * D for x in a for i in range(n) for j in range(n - i)})
    f = {h: abs(h - a[0]) for h in heights}
    for x in a[1:]:
        f = {h: abs(h - x) + min((f[g] for g in heights if h - U <= g <= h + D), default=10**18) for h in heights}
    print(min(f.values()))


main()
