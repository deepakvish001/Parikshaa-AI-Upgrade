def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget = data[:3]
    c = data[3:]
    best = first = 0
    for left in range(n):
        total = block = top = 0
        for right in range(left, n):
            total += c[right]
            block += c[right]
            if right - left >= m:
                block -= c[right - m]
            if block > top:
                top = block
            if total - top > budget:
                break
            if right - left + 1 > best:
                best, first = right - left + 1, left + 1
    print(best, first)


import sys

main()
