import sys


def stair_walk(n, s):
    # Return a walk of n minutes with effort s as a string of U and D, or "NO".
    m = n // 2
    if n % 2 == 1 or s < m or s > m * m or (s - m) % 2 == 1:
        return "NO"
    h = 1
    while h < m and m + (h + 1) * h <= s:
        h += 1
    if m:
        return "U" * h + "D" * h + "UD" * (m - h)
    walk = ["D"] * n
    for k in range(m):
        early = min(k, extra)  # viz: early
        extra -= early
        walk[2 * k - early] = "U"  # viz: place
    return "".join(walk)


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(stair_walk(data[1 + 2 * i], data[2 + 2 * i]))


main()
