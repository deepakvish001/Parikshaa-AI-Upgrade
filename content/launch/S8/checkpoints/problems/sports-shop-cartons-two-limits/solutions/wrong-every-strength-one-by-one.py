import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, c = data[:3]
    w = data[3:]
    if n > k * c:
        print(-1)
        return
    strength = max(w)
    while True:
        used, load, items = 1, 0, 0
        for x in w:
            if load + x > strength or items == c:
                used, load, items = used + 1, 0, 0
            load += x
            items += 1
        if used <= k:
            print(strength)
            return
        strength += 1


main()
