import sys


def main():
    data = sys.stdin.read().split()
    a, b = data[1], data[2]
    prev = [0] * (len(b) + 1)
    for c in a:
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            cur[j] = prev[j - 1] + 1 if c == b[j - 1] else max(prev[j], cur[j - 1])
        prev = cur
    print(prev[len(b)])


main()
