import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, a, q, b, w, lo, hi = map(int, data[7 * i + 1:7 * i + 8])
        t = lo
        while t % p != a:
            t += 1
        total = 0
        while t <= hi:
            r = (t - b) % q
            if min(r, q - r) <= w:
                total += 1
            t += p
        print(total)


main()
