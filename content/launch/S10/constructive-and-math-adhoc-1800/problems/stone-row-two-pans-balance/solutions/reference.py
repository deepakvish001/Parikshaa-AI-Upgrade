import sys


def split_stones(n, s):
    # Return (difference, string of L and R).
    total = n * s + n * (n - 1) // 2
    k = n // 2
    low = k * s + k * (k - 1) // 2
    goal = min(total // 2, low + k * (n - k))
    full, rest = divmod(goal - low, n - k)
    side = ["R"] * n
    for i in range(k):
        move = 0
        if i >= k - full:
            move = n - k
        elif i == k - full - 1:
            move = rest
        side[i + move] = "L"  # viz: place
    return total - 2 * goal, "".join(side)


def main():
    n, s = map(int, sys.stdin.read().split())
    diff, side = split_stones(n, s)
    print(diff)
    print(side)


main()
