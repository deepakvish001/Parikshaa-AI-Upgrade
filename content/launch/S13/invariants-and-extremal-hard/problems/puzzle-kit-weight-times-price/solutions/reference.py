import sys


def smallest_product(n, k, P, Q, a, b):
    # Return the smallest (P + sum of a) * (Q + sum of b) over k chosen puzzles.
    def lowest(x, y):
        keys = sorted([(x * a[i] + y * b[i]) * n + i for i in range(n)])
        kit = [key % n for key in keys[:k]]
        return P + sum([a[i] for i in kit]), Q + sum([b[i] for i in kit])

    big = 3 * 10**7
    light, cheap = lowest(big, 1), lowest(1, big)
    best = min(light[0] * light[1], cheap[0] * cheap[1])
    todo = [(light, cheap)]
    while todo:
        s, t = todo.pop()
        x, y = s[1] - t[1], t[0] - s[0]
        c = lowest(x, y)
        best = min(best, c[0] * c[1])  # viz: segment
        if x * c[0] + y * c[1] < x * s[0] + y * s[1]:
            todo.append((c, t))
            todo.append((s, c))
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, P, Q = data[:4]
    print(smallest_product(n, k, P, Q, data[4:4 + n], data[4 + n:]))


main()
