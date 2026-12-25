def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget = data[:3]
    c = data[3:]
    left = paid = best = first = 0
    for right in range(n):
        if right - m >= left:
            paid += c[right - m]
        while paid > budget:
            paid -= c[left]
            left += 1
        if right - left + 1 > best:
            best, first = right - left + 1, left + 1
    print(best, first)


import sys

main()
