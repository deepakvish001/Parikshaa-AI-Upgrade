import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    w = data[2:2 + m]
    a = data[2 + m:]
    for i in range(n):
        best, ways = -1, 0
        for j in range(n):
            if i == j:
                continue
            score = sum(w[b] for b in range(m) if (a[i] | a[j]) >> b & 1)
            if score > best:
                best, ways = score, 1
            elif score == best:
                ways += 1
        print(best, ways)


main()
