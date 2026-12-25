import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    left = [0] + data[2::2]
    right = [0] + data[3::2]
    big = 10**9
    near = [big] * (n + 1)
    pairs = 0
    for node in range(n, 0, -1):
        if not left[node] and not right[node]:
            near[node] = 0
            continue
        a, b = near[left[node]], near[right[node]]
        near[node] = min(a, b) + 1
        if a + b + 2 <= d:
            pairs += 1
    print(pairs)


main()
