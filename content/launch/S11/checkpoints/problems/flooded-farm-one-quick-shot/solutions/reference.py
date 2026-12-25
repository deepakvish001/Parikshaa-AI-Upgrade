import sys


def most_saved(T, t, v, d):
    # Return the largest total of health points.
    order = sorted(range(len(t)), key=lambda i: t[i] / d[i] if d[i] else float("inf"))
    low = -10**18
    plain = [0] + [low] * T
    shot = [low] * (T + 1)
    for i in order:
        need, value, loss = t[i], v[i], d[i]
        before = shot
        shot = [a if a > b + value else b + value for a, b in zip(before, plain)]  # viz: shot
        if need <= T:
            gain = [value - loss * x for x in range(need, T + 1)]
            shot[need:] = [a if a > b + g else b + g for a, b, g in zip(shot[need:], before, gain)]
            plain[need:] = [a if a > b + g else b + g for a, b, g in zip(plain[need:], plain, gain)]
    return max(max(plain), max(shot))


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(most_saved(data[1], data[2::3], data[3::3], data[4::3]))


main()
