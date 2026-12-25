import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = data[2:2 + n]
    last = 0
    for k in range(q):
        x, y = data[2 + n + 2 * k], data[3 + n + 2 * k]
        l, r = sorted(((x + last) % n, (y + last) % n))
        wires = total = 0
        for i in range(l, r + 1):
            high = 0
            for j in range(i + 1, r + 1):
                if high < min(h[i], h[j]):
                    wires += 1
                    total += j - i
                high = max(high, h[j])
        print(wires, total)
        last = total


main()
