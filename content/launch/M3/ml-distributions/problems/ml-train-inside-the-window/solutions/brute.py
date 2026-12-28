import sys


def window_facts(a, b, x):
    height, by_then = [], []
    for minute in x:
        if minute < a:
            height.append(0.0)
            by_then.append(0.0)
        elif minute > b:
            height.append(0.0)
            by_then.append(1.0)
        else:
            height.append(1.0 / (b - a))
            by_then.append(1.0 - (b - minute) / (b - a))
    middle = a + (b - a) / 2
    half = (b - a) / 2
    return middle, half * half / 3, height, by_then


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, a, b = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        x = [float(v) for v in data[at:at + m]]
        at += m
        mean, variance, height, by_then = window_facts(a, b, x)
        print("%.6f %.6f" % (mean, variance))
        for h, f in zip(height, by_then):
            print("%.6f %.6f" % (h, f))


main()
