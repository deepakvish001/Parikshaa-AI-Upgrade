import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap, gap = data[0], data[1], data[2]
    w = data[3:]
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            if w[i] + w[j] <= cap and abs(w[i] - w[j]) >= gap:
                pairs += 1
    print(pairs)


main()
