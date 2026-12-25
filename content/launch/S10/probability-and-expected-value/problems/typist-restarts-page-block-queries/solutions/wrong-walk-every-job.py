import sys


M = 998244353


def typing_times(t, a, jobs):
    n = len(t)
    inverse = [0] + [100 * pow(x, M - 2, M) % M for x in range(1, 101)]
    percent = pow(100, M - 2, M)
    grow = [1] * (n + 1)
    total = [0] * (n + 1)
    shrink = 1
    for i in range(n):
        total[i + 1] = (total[i] + t[i] * shrink) % M  # viz: line
        grow[i + 1] = grow[i] * inverse[a[i]] % M
        shrink = shrink * a[i] % M * percent % M
    answers = []
    for l, r in jobs:
        value = 0
        for i in range(l - 1, r):
            value = (value + t[i]) * inverse[a[i]] % M
        answers.append(value)
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    t = data[2:2 + n]
    a = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    jobs = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, typing_times(t, a, jobs))))


main()
