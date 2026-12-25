import sys


def lightest_row(n, limit, a):
    # a has n weights. Return the list of weights of the lightest-front row.
    low = min(a)
    free = sorted(x for x in a if x + low <= limit)
    row = []
    used = 0
    for x in a:
        if x + low <= limit:
            best = 0
            for k in range(len(free)):
                if free[k] < free[best]:
                    best = k
            row.append(free.pop(best))
            free.append(10**10)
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
