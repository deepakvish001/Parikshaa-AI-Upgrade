import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # total = (a[0] - k) + ... + (a[i] - k). A stretch averages exactly k when its shifted total is 0,
    # that is, when the running total at its last trip equals the running total just before its first.
    seen = {0: 1}   # before trip 1 the running total is 0
    total = 0
    ans = 0
    for i in range(n):
        total += a[i] - k
        before = seen.get(total, 0)
        ans += before   # viz: trip
        seen[total] = before + 1
    sys.stdout.write(f"{ans}\n")


main()
