import sys


def name_of(a, rate):
    d = 1.0 - rate * (2.0 * a * 1.0)
    if abs(d) < 1e-9:
        return "lands"
    if d > 0:
        return "glides" if 1.0 - d > 0.1 - 1e-9 else "crawls"
    if abs(-d - 1.0) < 1e-9:
        return "swings"
    return "bounces" if -d < 1.0 else "escapes"


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        a, c, start = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        at += 5
        for word in data[at:at + m]:
            rate = float(word)
            x = start
            for _ in range(k):
                x = x - rate * 2.0 * a * (x - c)
                if abs(x - c) > 1e9:
                    break
            place = "far" if abs(x - c) > 1e6 else "%.6f" % x
            print(name_of(a, rate), place)
        at += m


main()
