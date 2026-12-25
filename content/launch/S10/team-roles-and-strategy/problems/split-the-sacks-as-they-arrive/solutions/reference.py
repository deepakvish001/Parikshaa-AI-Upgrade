import sys


def split_times(a, b):
    # a[i], b[i]: minutes of the two members for lot i+1. Return (p, q) for every arrival.
    n = len(a)
    order = sorted(range(n), key=lambda i: a[i] / b[i])
    rank = [0] * n
    for k in range(n):
        rank[order[k]] = k + 1
    tree_a = [0] * (n + 1)
    tree_b = [0] * (n + 1)
    top = 1
    while top * 2 <= n:
        top *= 2
    total_b = 0
    answer = []
    for i in range(n):
        k = rank[i]
        while k <= n:
            tree_a[k] += a[i]
            tree_b[k] += b[i]
            k += k & -k
        total_b += b[i]
        pos = 0
        first = 0  # sum of a before the shared lot
        second = 0  # sum of b before the shared lot
        step = top
        while step > 0:
            if pos + step <= n and first + second + tree_a[pos + step] + tree_b[pos + step] < total_b:
                pos += step
                first += tree_a[pos]
                second += tree_b[pos]
            step //= 2
        j = order[pos]
        p = first * b[j] + a[j] * (total_b - second)
        q = a[j] + b[j]
        g = math.gcd(p, q)
        answer.append((p // g, q // g))  # viz: time
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    for p, q in split_times(data[1:n + 1], data[n + 1:]):
        print(p, q)


import math

main()
