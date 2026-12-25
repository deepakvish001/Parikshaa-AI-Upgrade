import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1]
    freq = data[2:]

    def go(left, right, looks):
        if left > right:
            return 0
        if looks == 0:
            return 10**12
        paid = sum(freq[left:right + 1])
        return paid + min(go(left, m - 1, looks - 1) + go(m + 1, right, looks - 1) for m in range(left, right + 1))

    answer = go(0, n - 1, h)
    print(answer if answer < 10**12 else -1)


main()
