import sys


def main():
    data = sys.stdin.read().split()
    m, t = int(data[0]), int(data[1])
    seen = [int(x) for x in data[2:2 + m]]
    for i in range(m):
        x = seen[i]
        for j in range(i):
            b = seen[j]
            if b == t or (b < t and x <= b) or (b > t and x >= b):
                print(i + 1)
                return
    print(0)


main()
