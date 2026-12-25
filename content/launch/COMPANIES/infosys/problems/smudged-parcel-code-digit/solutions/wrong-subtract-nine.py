import sys


def value(d, place):
    if place % 3 == 0:
        t = d * 3
        return t - 9 if t > 9 else t
    return d


def fit_digit(code):
    # Return (smallest digit that works, how many digits work), or (-1, 0).
    total = 0
    hole = 0
    for place in range(1, len(code) + 1):
        ch = code[len(code) - place]
        if ch == "?":
            hole = place  # viz: hole
        else:
            total += value(int(ch), place)  # viz: add
    good = [d for d in range(10) if (total + value(d, hole)) % 10 == 0]
    return (good[0], len(good)) if good else (-1, 0)


def main():
    code = sys.stdin.read().split()[0]
    print(*fit_digit(code))


main()
