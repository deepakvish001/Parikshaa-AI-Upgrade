import sys


def possible_last(n, u, v):
    order = sorted(v)
    total = k = prefix = 0
    for i in range(n):
        x = order[i]
        while k < n and order[k] <= x:
            prefix += order[k]  # viz: take
            k += 1
        if x == order[0] and k * (x + 1) - prefix - 1 <= u:
            total += 1
    return total


def main():
    data = sys.stdin.read().split()
    n, u = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:]]
    print(possible_last(n, u, v))


main()
