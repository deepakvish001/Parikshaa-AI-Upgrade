import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:2 + n]]
    # Unloading x tonnes from the 2 ends leaves a middle block that holds total - x tonnes.
    # Fewest moves = n - (the longest middle block with exactly that sum).
    target = sum(w) - x
    if target < 0:
        print(-1)
        return
    keep = -1     # length of the longest block with sum == target; -1 = none yet
    cur = 0       # sum of w[left..right]
    left = 0
    for right in range(n):
        cur += w[right]   # viz: add
        while cur > target:
            cur -= w[left]
            left += 1   # viz: drop
        if cur == target:
            keep = max(keep, right - left + 1)   # viz: match
    print(n - keep if keep >= 0 else -1)


main()
