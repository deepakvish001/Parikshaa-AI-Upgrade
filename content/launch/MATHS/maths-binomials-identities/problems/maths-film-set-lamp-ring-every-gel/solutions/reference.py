import sys


def lamp_rings(queries):
    # queries is a list of (n, k). Return one answer for each, modulo 1000000007.
    mod = 1000000007
    answers = []
    for n, k in queries:
        choose = [1]
        for j in range(k):
            choose.append(choose[-1] * (k - j) // (j + 1))
        signed = [(-1) ** j * choose[j] % mod for j in range(k + 1)]

        def all_used(c):
            return sum(signed[j] * pow(k - j, c, mod) for j in range(k + 1)) % mod

        total = 0
        d = 1
        while d * d <= n:
            if n % d == 0:
                for turn in {d, n // d}:
                    phi, rest, p = turn, turn, 2
                    while p * p <= rest:
                        if rest % p == 0:
                            phi -= phi // p
                            while rest % p == 0:
                                rest //= p
                        p += 1
                    if rest > 1:
                        phi -= phi // rest
                    total += phi * all_used(n // turn)  # viz: turn
            d += 1
        if n % 2:
            total += n * all_used((n + 1) // 2)  # viz: flip
        else:
            total += n // 2 * (all_used(n // 2 + 1) + all_used(n // 2))  # viz: pair
        answers.append(total % mod * pow(2 * n, -1, mod) % mod)
    return answers


def main():
    data = sys.stdin.read().split()
    queries = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(int(data[0]))]
    print(*lamp_rings(queries), sep="\n")


main()
