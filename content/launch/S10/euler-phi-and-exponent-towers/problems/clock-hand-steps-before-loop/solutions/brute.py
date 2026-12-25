import sys


def main():
    data = sys.stdin.read().split()
    for m in (int(x) for x in data[1:1 + int(data[0])]):
        total = 0
        for a in range(m):
            seen = {}
            x, t = 1 % m, 0
            while x not in seen:
                seen[x] = t
                x = x * a % m
                t += 1
            total += seen[x]
        print(total)


main()
