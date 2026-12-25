import sys


def count_plans(n, a):
    # Count the cuts of a into safe groups, modulo 1000000007.
    mod = 1000000007
    prefix = [0] * (n + 1)
    prefix[0] = 1
    stack = []
    way = 1
    for r in range(1, n + 1):
        x = a[r - 1]
        while stack and stack[-1][0] < x:
            stack.pop()  # viz: pop
        total = same = way
        heavier = 0
        if stack:
            value, index, below, group, before = stack[-1]
            total = (below + way) % mod
            if value == x:
                same = (group + way) % mod
                heavier = before
            else:
                heavier = index
        stack.append((x, r, total, same, heavier))
        ends = prefix[r - 1] - (prefix[heavier - 1] if heavier else 0)
        way = (ends + total - (prefix[r - 1] - (prefix[r - 2] if r > 1 else 0))) % mod
        prefix[r] = (prefix[r - 1] + way) % mod  # viz: add
    return way


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(count_plans(n, a))


main()
