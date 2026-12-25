import sys


def min_second(a, B, p, e):
    return B + (-a - B) % (p ** e)
    step, m = p ** e, a
    while m % p == 0:
        m //= p
        step *= p
    upper = B + step
    limit = max(upper, a)
    best = {(0, 0, 1): 0}
    place = 1
    while place <= limit:
        x, y = a // place % p, B // place % p
        found = {}
        for (carry, count, side), low in best.items():
            need = max(0, p - x - carry)
            for d in (0, need, y):
                value = low + d * place
                if d >= p or value > upper:
                    continue
                out = 1 if x + d + carry >= p else 0
                new_side = side if d == y else (2 if d > y else 0)
                key = (out, min(e, count + out), new_side)
                if value < found.get(key, value + 1):
                    found[key] = value
        best = found
        place *= p  # viz: digit
    return min(v for (carry, count, side), v in best.items() if count == e and side >= 1)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(min_second(*(int(x) for x in data[4 * i + 1:4 * i + 5])))


main()
