import sys


def most_money(v, d, t, T):
    # Order i is worth v[i], loses d[i] each minute and needs t[i] stove minutes; T minutes of stove.
    n = len(v)
    order = sorted(range(n), key=lambda i: t[i] / d[i] if d[i] else float("inf"))
    low = -(10 ** 18)
    plain = [low] * (T + 1)
    boxed = [low] * (T + 1)
    plain[0] = 0
    for i in order:
        value, loss, need = v[i], d[i], t[i]
        for j in range(T, -1, -1):
            best = plain[j] + value
            if best > boxed[j]:
                boxed[j] = best
            if j >= need:
                gain = value - loss * j
                if boxed[j - need] + gain > boxed[j]:
                    boxed[j] = boxed[j - need] + gain
                if plain[j - need] + gain > plain[j]:
                    plain[j] = plain[j - need] + gain
        top = max(max(plain), max(boxed))  # viz: dish
    return max(max(plain), max(boxed))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    v = data[2:2 + 3 * n:3]
    d = data[3:2 + 3 * n:3]
    t = data[4:2 + 3 * n:3]
    print(most_money(v, d, t, T))


main()
