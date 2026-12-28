import sys


def whole(text):
    return round(float(text) * 100)


def main():
    data = sys.stdin.read().split()
    at = 1
    one = 10 ** 11
    for _ in range(int(data[0])):
        m, q = int(data[at]), int(data[at + 1])
        at += 2
        a = [whole(v) for v in data[at:at + m]]
        b = [whole(v) for v in data[at + m:at + 2 * m]]
        xs = [whole(v) for v in data[at + 2 * m:at + 2 * m + q]]
        at += 2 * m + q

        def f(x):
            return max(k * x + c * one for k, c in zip(a, b))

        for v in xs:
            x = v * (one // 100)
            step = 100
            here, left, right = f(x), f(x - step), f(x + step)
            low, high = (here - left) / step / 100, (right - here) / step / 100
            best = 1 if left >= here and right >= here else 0
            print("%.9f %.9f %.9f %d" % (here / one / 100, low, high, best))


main()
