import sys


def main():
    data = sys.stdin.read().split()
    n, m, s = int(data[0]), int(data[1]), data[2]
    total = 0
    for i in range(n):
        image = list(range(m))
        for j in range(i, n):
            if s[j] == "L":
                image = [(-v) % m for v in image]
            else:
                image = [(1 - v) % m for v in image]
            if image == list(range(m)):
                total += 1
    print(total)


main()
