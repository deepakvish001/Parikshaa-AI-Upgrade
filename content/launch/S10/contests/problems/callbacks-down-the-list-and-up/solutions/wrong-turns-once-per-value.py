import sys


def closing_call(a):
    # a[i] calls close the complaint of customer i + 1. Return the closing call of each.
    n = len(a)
    tree = [0] * (n + 1)
    for i in range(1, n + 1):
        tree[i] = i & -i
    order = sorted(range(n), key=a.__getitem__)
    done = [0] * n
    closed_sum, at = 0, 0
    group = 0
    while at < n:
        v = a[order[at]]
        group += 1
        end = at
        while end < n and a[order[end]] == v:
            end += 1
        alive = n - at
        before = closed_sum + alive * (v - 1)
        for t in range(at, end):
            i = order[t]
            left, x = 0, i + 1  # viz: ask
            while x:
                left += tree[x]
                x &= x - 1
            done[i] = before + (left if group % 2 == 1 else alive - left + 1)
        for t in range(at, end):
            x = order[t] + 1
            while x <= n:
                tree[x] -= 1
                x += x & -x
        closed_sum += v * (end - at)
        at = end
    return done


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    print(*closing_call(a))


main()
