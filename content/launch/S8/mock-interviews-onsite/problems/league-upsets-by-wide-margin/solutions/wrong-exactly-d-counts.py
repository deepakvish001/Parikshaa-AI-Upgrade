import sys


def count_upsets(rating, D):
    # rating is in final table order. Return the number of big upsets.
    values = sorted(set(rating))
    size = len(values)
    tree = [0] * (size + 1)
    total = 0
    for value in rating:
        i = bisect_right(values, value - D)
        below = 0
        while i:
            below += tree[i]
            i &= i - 1
        total += below
        i = bisect_left(values, value) + 1
        while i <= size:
            tree[i] += 1  # the Fenwick update
            i += i & -i
        done = total  # viz: team
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_upsets(data[2:], data[1]))


from bisect import bisect_left, bisect_right

main()
