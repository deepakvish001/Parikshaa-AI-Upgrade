import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    left = 0
    while left + 1 < n and a[left] <= a[left + 1]:
        left += 1
    if left == n - 1:
        print(0)
        return
    right = n - 1
    while a[right - 1] <= a[right]:
        right -= 1
    j = right
    while j < n and a[j] < a[left]:
        j += 1
    i = left
    while i >= 0 and a[i] > a[right]:
        i -= 1
    print(min(j - left - 1, right - i - 1))


main()
