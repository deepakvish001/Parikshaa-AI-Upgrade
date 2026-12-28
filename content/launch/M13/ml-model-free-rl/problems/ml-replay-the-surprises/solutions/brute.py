import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count):
        nonlocal at
        at += count
        return [float(x) for x in data[at - count:at]]

    for _ in range(int(data[0])):
        n, k, rounds = (int(x) for x in take(3))
        alpha, beta, eps = take(3)
        errors = take(n)
        us = [take(k) for _ in range(rounds)]
        fresh = [take(k) for _ in range(rounds)]
        for r in range(rounds):
            p = [(abs(e) + eps) ** alpha for e in errors]
            total = 0.0
            for x in p:
                total += x
            picks = []
            for j in range(k):
                mark = (j + us[r][j]) * (total / k)
                run, i = p[0], 0
                while run <= mark and i < n - 1:
                    i += 1
                    run += p[i]
                picks.append(i)
            raw = [(n * p[i] / total) ** -beta for i in picks]
            print(" ".join(str(i) for i in picks))
            print(" ".join("%.6f" % (x / max(raw)) for x in raw))
            for j in range(k):
                errors[picks[j]] = fresh[r][j]


main()
