import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, budget = d[:3]
    use = d[3:]
    pre = [0]
    for x in use:
        pre.append(pre[-1] + x)
    best, start = 0, 0
    for left in range(n):
        block = 0
        for right in range(left, n):
            if right - left + 1 <= k:
                need = 0
            else:
                need = pre[right + 1] - pre[left]
            if right - left + 1 >= k:
                block = max(block, pre[right + 1] - pre[right + 1 - k])
            if need:
                need -= block
            if need <= budget and right - left + 1 > best:
                best, start = right - left + 1, left + 1
    print(best, start)


main()
