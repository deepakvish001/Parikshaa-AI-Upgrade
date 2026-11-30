import sys

sys.setrecursionlimit(10000)


def count_teams(a, pre, start, need, total, low, high):
    # a is sorted (weakest first) and pre[i] = a[0] + ... + a[i - 1].
    # Counts the ways to pick `need` more players from a[start..] so that
    # total + their skills lands in [low, high].
    n = len(a)
    if need == 0:
        return 1 if low <= total <= high else 0  # viz: done
    if n - start < need:
        return 0
    if total + pre[n] - pre[n - need] < low:
        return 0  # viz: weak
    count = 0
    for i in range(start, n - need + 1):
        if total + pre[i + need] - pre[i] > high:
            break  # viz: dear
        count += count_teams(a, pre, i + 1, need - 1, total + a[i], low, high)
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n, k, low, high = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    a = sorted(int(x) for x in data[4:4 + n])
    pre = [0]
    for x in a:
        pre.append(pre[-1] + x)
    print(count_teams(a, pre, 0, k, 0, low, high))


main()
