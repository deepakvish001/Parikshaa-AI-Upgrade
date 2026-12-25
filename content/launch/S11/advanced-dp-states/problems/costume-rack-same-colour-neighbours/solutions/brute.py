import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[0], data[1]
    left = data[2:]
    n = sum(left)

    def go(done, last, twins):
        if done == n:
            return 1 if twins == k else 0
        total = 0
        for c in range(m):
            if left[c]:
                left[c] -= 1
                total += go(done + 1, c, twins + (c == last))
                left[c] += 1
        return total

    print(go(0, -1, 0) % 1000000007)


main()
