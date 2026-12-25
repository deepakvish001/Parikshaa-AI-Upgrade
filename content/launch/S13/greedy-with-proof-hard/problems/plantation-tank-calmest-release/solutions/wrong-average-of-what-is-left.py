import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, C, a = data[0], data[1], data[2:]
    rest, level, damage = sum(a), 0, 0
    for i in range(n):
        level += a[i]
        need = level if i == n - 1 else max(0, level - C)
        x = min(level, max(need, rest // (n - i)))
        damage += x * x
        level -= x
        rest -= x
    print(damage)


main()
