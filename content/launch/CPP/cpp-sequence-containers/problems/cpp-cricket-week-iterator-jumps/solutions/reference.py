import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    runs = data[2:2 + n]
    for i in range(q):
        l, r, k = data[2 + n + 3 * i:5 + n + 3 * i]
        part = runs[l - 1:r]
        places = [p for p in range(len(part)) if p % k == 0]
        total = sum(part[p] for p in places)
        left = len(part) - 1 - places[-1]
        back = part[-k] if k <= len(part) else -1
        print(total, left, back)


main()
