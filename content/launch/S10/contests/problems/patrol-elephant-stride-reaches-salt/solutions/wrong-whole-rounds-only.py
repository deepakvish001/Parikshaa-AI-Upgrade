import sys


def count_strides(n, questions):
    primes = []
    rest = n
    d = 2
    while d * d <= rest:
        if rest % d == 0:
            primes.append(d)
            while rest % d == 0:
                rest //= d
        d += 1
    if rest > 1:
        primes.append(rest)
    answers = []
    for x, last in questions:
        banned = []
        for p in primes:
            power = p
            while n % power == 0 and x % power == 0:
                power *= p
            if n % power == 0:
                banned.append(power)
        terms = [(1, 1)]
        for b in banned:
            terms += [(value * b, -sign) for value, sign in terms]
        total = 0
        for value, sign in terms:
            total += sign * (n // value)  # viz: term
        total *= last // n
        answers.append(total)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    questions = [(int(data[2 + 2 * j]), int(data[3 + 2 * j])) for j in range(q)]
    for answer in count_strides(n, questions):
        print(answer)


main()
