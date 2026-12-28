import sys


def calm_lines(count, window, alpha):
    n = len(count)
    even, fading = [], []
    for day in range(n):
        inside = [count[d] for d in range(n) if day - window < d <= day]
        even.append(sum(inside) / len(inside))
        keep = (1 - alpha) ** day * count[0]
        for d in range(1, day + 1):
            keep += alpha * (1 - alpha) ** (day - d) * count[d]
        fading.append(keep)
    answers = [even, fading]
    for v in (even, fading):
        steps = [abs(v[i] - v[i - 1]) for i in range(1, n)]
        answers.append(sum(steps) / len(steps) if steps else 0.0)
    return answers


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, window, alpha = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        count = [int(x) for x in data[at:at + n]]
        at += n
        even, fading, w1, w2 = calm_lines(count, window, alpha)
        print(" ".join("%.6f" % v for v in even))
        print(" ".join("%.6f" % v for v in fading))
        print("%.6f %.6f" % (w1, w2))


main()
