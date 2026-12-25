import sys


def lightest_row(n, limit, a):
    # a has n weights. Return the list of weights of the lightest-front row.
    low = min(a)
    order = sorted(a)
    if n > 1 and order[0] + order[1] <= limit:
        return order
    free = sorted(x for x in a if x + low <= limit)
    row = []
    used = 0
    for x in a:
        if x + low <= limit:
            row.append(free[used])  # viz: put
            used += 1
        else:
            row.append(x)  # viz: keep
    return row


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(*lightest_row(n, limit, a))


main()
