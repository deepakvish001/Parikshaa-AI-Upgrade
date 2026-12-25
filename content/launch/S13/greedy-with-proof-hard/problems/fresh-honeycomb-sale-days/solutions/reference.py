import sys


def best_income(n, D, a, u, p):
    # a[i], u[i] and p[i] belong to day i + 1. Return the largest income.
    size = 1
    while size < n:
        size *= 2
    # Each tree holds steps; a node keeps the sum of its steps and the smallest prefix sum in it.
    # Prefix sums of the first tree are A[r] - S[r], of the second one S[l-1] - A[l-D-1].
    end_sum, start_sum = [0] * (2 * size), [0] * (2 * size)
    for i in range(n):
        end_sum[size + i] = a[i]
        if i > D:
            start_sum[size + i] = -a[i - D - 1]
    end_min, start_min = end_sum[:], start_sum[:]
    for total, least in ((end_sum, end_min), (start_sum, start_min)):
        for x in range(size - 1, 0, -1):
            total[x] = total[2 * x] + total[2 * x + 1]
            least[x] = min(least[2 * x], total[2 * x] + least[2 * x + 1])
    income = 0
    for day in sorted(range(n), key=lambda i: -p[i]):
        x = size + day
        before, run = 0, end_sum[x]
        after = run
        until = start_sum[x]
        while x > 1:
            if x & 1:
                before += end_sum[x - 1]
                until += start_sum[x - 1]
                if start_min[x - 1] < until:
                    until = start_min[x - 1]
            else:
                if run + end_min[x + 1] < after:
                    after = run + end_min[x + 1]
                run += end_sum[x + 1]
            x >>= 1
        sold = min(u[day], before + after + until)
        income += sold * p[day]  # viz: day
        if sold == 0:
            continue
        for total, least, at, by in ((end_sum, end_min, day, -sold), (start_sum, start_min, day + 1, sold)):
            if at == n:
                continue
            x = size + at
            total[x] += by
            least[x] += by
            x >>= 1
            while x:
                left = 2 * x
                total[x] += by
                first, second = least[left], total[left] + least[left + 1]
                least[x] = first if first < second else second
                x >>= 1
    return income


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, D = data[0], data[1]
    print(best_income(n, D, data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:2 + 3 * n]))


main()
