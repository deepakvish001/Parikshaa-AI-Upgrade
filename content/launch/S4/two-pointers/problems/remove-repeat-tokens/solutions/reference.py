import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    # slow is the index of the last number kept; a[0..slow] is the clean list so far.
    # fast reads every number once. a[0] is always kept, so slow starts at 0.
    slow = 0
    for fast in range(1, n):
        if a[fast] != a[slow]:  # viz: check
            # A new number: it goes right after the last kept one.
            slow += 1
            a[slow] = a[fast]  # viz: keep
    k = slow + 1
    sys.stdout.write(f"{k}\n" + " ".join(map(str, a[:k])) + "\n")


main()
