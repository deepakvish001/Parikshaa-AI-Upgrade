import sys


def rising_plans(n, s, t):
    # Return the number of good wiring plans for one telegram, modulo 1000000007.
    mod = 1000000007
    m = t - s - 1
    base = pow(n, (n - 3 - m) % (mod - 1), mod)
    step = pow(n + 1, (m - 1) % (mod - 1), mod)
    return base * step % mod * (2 * n + 2 + m) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    answers = []
    for i in range(q):
        s, t = data[2 + 2 * i], data[3 + 2 * i]
        answers.append(rising_plans(n, s, t))  # viz: ask
    print("\n".join(map(str, answers)))


main()
