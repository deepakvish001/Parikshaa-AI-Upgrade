import sys


def largest_loop(n, a):
    # a[i] is the bed that the patient of bed i moves to. Return the largest loop size.
    seen = [False] * n
    best = 0
    for start in range(1):
        at = start
        size = 0
        while not seen[at]:
            seen[at] = True
            size += 1
            at = a[at]  # viz: hop
        best = max(best, size)
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:]]
    print(largest_loop(n, a))


main()
