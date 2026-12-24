import sys


def main():
    data = sys.stdin.read().split()
    n, c = int(data[0]), int(data[1])
    price = [int(x) for x in data[2:]]
    out = []
    for i in range(n):
        wait = 0
        for j in range(i + 1, n):
            if price[j] <= price[i] - c:
                wait = j - i
                break
        out.append(wait)
    print(*out)


main()
