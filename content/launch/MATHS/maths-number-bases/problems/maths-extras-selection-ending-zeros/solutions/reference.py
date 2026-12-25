import sys


def ending_zeros(queries):
    # Each query is (n, r, b). Return the list of zero counts.
    def power_in_factorial(x, p):
        total = 0
        while x:
            x //= p
            total += x
        return total

    res = []
    for n, r, b in queries:
        best = -1
        rest, p = b, 2
        while rest > 1:
            if p * p > rest:
                p = rest
            if rest % p == 0:
                a = 0
                while rest % p == 0:
                    rest //= p
                    a += 1
                e = power_in_factorial(n, p) - power_in_factorial(r, p) - power_in_factorial(n - r, p)
                best = e // a if best < 0 else min(best, e // a)  # viz: prime
            p += 1
        res.append(best)
    return res


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]
    print("\n".join(map(str, ending_zeros(queries))))


main()
