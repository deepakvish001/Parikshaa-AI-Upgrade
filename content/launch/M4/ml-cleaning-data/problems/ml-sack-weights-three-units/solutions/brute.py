import sys


def weights_in_kg(weight, unit, item, factor, usual):
    kilos, used = [], []
    for w, code, i in zip(weight, unit, item):
        if code == -1:
            far = []
            for f in factor:
                k = w * f
                far.append(max(k / usual[i], usual[i] / k))
            best = min(far)
            code = 0
            while far[code] > best * (1 + 1e-9):
                code += 1
        kilos.append(w * factor[code])
        used.append(code)
    return kilos, used


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count, kind):
        nonlocal at
        at += count
        return [kind(x) for x in data[at - count:at]]

    for _ in range(int(data[0])):
        n, u, m = take(3, int)
        factor, usual = take(u, float), take(m, float)
        weight, unit, item = take(n, float), take(n, int), take(n, int)
        kilos, used = weights_in_kg(weight, unit, item, factor, usual)
        print(" ".join("%.6f" % x for x in kilos))
        print(" ".join(map(str, used)))


main()
