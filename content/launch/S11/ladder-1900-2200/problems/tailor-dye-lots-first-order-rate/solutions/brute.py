import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[:3]
    m = data[3::2]
    r = data[4::2]

    def best(start):
        if start == n:
            return 0
        metres = 0
        result = None
        for end in range(start, min(n, start + K)):
            metres += m[end]
            value = F + r[start] * metres + best(end + 1)
            if result is None or value < result:
                result = value
        return result

    print(best(0))


main()
