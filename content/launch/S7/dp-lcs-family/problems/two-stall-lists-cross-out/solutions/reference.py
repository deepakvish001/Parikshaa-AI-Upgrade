import sys


def cross_outs(a, b):
    prev = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                cur[j] = prev[j - 1] + 1
            else:
                cur[j] = prev[j] if prev[j] > cur[j - 1] else cur[j - 1]
            kept = cur[j]  # viz: cell
        prev = cur
    return len(a) + len(b) - 2 * prev[len(b)]


def main():
    a, b = sys.stdin.read().split()
    print(cross_outs(a, b))


main()
