import sys


def count_days(a, b, p, x):
    divisors = [d for d in range(1, int(x ** 0.5) + 1) if x % d == 0]
    divisors += [x // d for d in divisors if d * d != x]
    divisors.sort()
    index = {d: i for i, d in enumerate(divisors)}
    steps = []
    for d in divisors:
        steps.append([(c, index[d // c]) for c in divisors if c <= p and d % c == 0])
    free = [[1] + [0] * (len(divisors) - 1)]

    def below(limit):
        digits = []
        while limit:
            digits.append(limit % p)
            limit //= p
        while len(free) < len(digits):
            last = free[-1]
            free.append([sum(last[j] for c, j in step) for step in steps])
        need, total = x, 0
        for rest in range(len(digits) - 1, -1, -1):
            digit = digits[rest]
            for c, j in steps[index[need]]:
                if c <= digit:
                    total += free[rest][j]
            if need % (digit + 1):  # viz: walk
                break
            need //= digit + 1
        return total

    days = 0
    for n in range(a, b + 1):
        product = 1
        while n:
            product *= n % p + 1
            n //= p
        days += product == x
    return days


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, p, x = map(int, data[1 + 4 * i:5 + 4 * i])
        print(count_days(a, b, p, x))


main()
