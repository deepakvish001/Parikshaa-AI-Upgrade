import sys


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    club = list(range(n))
    total = n
    for i in range(m):
        a, b = int(data[3 + 2 * i]) - 1, int(data[4 + 2 * i]) - 1
        x, y = club[a], club[b]
        if x == y:
            print("same")
        elif club.count(x) + club.count(y) > k:
            print("full")
        else:
            club = [x if c == y else c for c in club]
            total -= 1
            print("joined")
    print(total)


main()
