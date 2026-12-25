import sys


def shortest_cut(a):
    n = len(a)
    left = 0
    while left + 1 < n and a[left] <= a[left + 1]:
        left += 1
    if left == n - 1:
        return 0
    right = n - 1
    while a[right - 1] <= a[right]:
        right -= 1
    best = min(n - left - 1, right)
    j = right
    for i in range(left + 1):
        j = right
        while j < n and a[j] < a[i]:
            j += 1  # viz: skip
        best = min(best, j - i - 1)  # viz: join
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    print(shortest_cut(a))


main()
