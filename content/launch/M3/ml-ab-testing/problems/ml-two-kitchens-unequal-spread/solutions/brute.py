import sys


def squared_error(values):
    n = len(values)
    mean = sum(values) / n
    return mean, sum((v - mean) ** 2 for v in values) / (n - 1) / n


def one_metric(a, b):
    if len(set(a)) == 1 and len(set(b)) == 1:
        return 0.0, 0.0
    ma, ea = squared_error(a)
    mb, eb = squared_error(b)
    both = ea + eb
    share = ea / both
    df = 1 / (share ** 2 / (len(a) - 1) + (1 - share) ** 2 / (len(b) - 1))
    return (ma - mb) / both ** 0.5, df


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n1, n2, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = []
        for _ in range(n1 + n2):
            rows.append([float(x) for x in data[at:at + k]])
            at += k
        answers = [one_metric([r[j] for r in rows[:n1]], [r[j] for r in rows[n1:]]) for j in range(k)]
        print(" ".join("%.9f" % x[0] for x in answers))
        print(" ".join("%.9f" % x[1] for x in answers))


main()
