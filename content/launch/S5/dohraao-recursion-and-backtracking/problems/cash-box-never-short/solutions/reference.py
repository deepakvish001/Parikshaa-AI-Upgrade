import sys

sys.setrecursionlimit(10000)


def count_orders(a, c):
    # Group equal amounts: vals in increasing order, left[j] = copies of vals[j] not placed yet.
    vals = sorted(set(a))
    left = [a.count(v) for v in vals]
    n = len(a)
    path = []
    first = []
    count = 0

    def build(balance):
        nonlocal count
        if len(path) == n:
            count += 1  # viz: leaf
            if not first:
                first.extend(path)
            return
        for j in range(len(vals)):
            if left[j] == 0:
                continue
            v = vals[j]
            if balance + v < 0:
                continue  # viz: short
            left[j] -= 1
            path.append(v)  # viz: place
            build(balance + v)
            path.pop()
            left[j] += 1

    build(c)
    return count, first


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    count, first = count_orders(a, c)
    print(count)
    if count > 0:
        print(" ".join(map(str, first)))


main()
