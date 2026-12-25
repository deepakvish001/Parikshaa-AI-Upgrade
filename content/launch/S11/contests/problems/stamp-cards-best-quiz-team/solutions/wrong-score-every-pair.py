import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + k]]
    c = [int(x) for x in data[2 + k:2 + k + n]]
    best, many = -1, 0
    for i in range(n):
        for j in range(i + 1, n):
            both = c[i] & c[j]
            score = 0
            for b in range(k):
                if both >> b & 1:
                    score += w[b]
            if score > best:
                best, many = score, 1
            elif score == best:
                many += 1
    print(best, many)


main()
