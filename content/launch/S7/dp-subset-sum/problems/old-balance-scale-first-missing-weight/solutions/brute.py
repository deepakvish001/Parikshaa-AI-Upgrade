import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    values = [0]
    for i in range(n):
        x = int(data[i + 1])
        values = [v + step for v in values for step in (-x, 0, x)]
    seen = set(values)
    g = 1
    while g in seen:
        g += 1
    print(g)


main()
