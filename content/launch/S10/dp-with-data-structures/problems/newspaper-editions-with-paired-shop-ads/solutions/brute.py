import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    a = data[1:]
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        count = {}
        happy = 0
        for j in range(i - 1, -1, -1):
            shop = a[j]
            c = count.get(shop, 0)
            count[shop] = c + 1
            if c == 1:
                happy += 1
            elif c == 2:
                happy -= 1
            best[i] = max(best[i], best[j] + happy)
    print(best[n])


main()
