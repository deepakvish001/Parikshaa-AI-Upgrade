import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Positions are 1-based in the statement: position i is a[i - 1] in the list.
    ans = 0  # 0 means "no step down": the list is non-decreasing
    for i in range(1, n):
        left, right = a[i - 1], a[i]  # viz: compare
        if left > right:  # strictly greater: equal neighbours are fine
            ans = i  # viz: found
            break  # the first step down is the answer, stop looking
    sys.stdout.write(f"{ans}\n")


main()
