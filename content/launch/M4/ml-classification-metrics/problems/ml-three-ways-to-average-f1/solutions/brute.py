import sys


def three_f1_averages(truth, guess, k):
    scores = []
    all_hits = all_true = all_guessed = 0
    weighted = 0.0
    for c in range(k):
        t = g = h = 0
        for a, b in zip(truth, guess):
            if a == c:
                t += 1
            if b == c:
                g += 1
            if a == c and b == c:
                h += 1
        all_hits += h
        all_true += t
        all_guessed += g
        if t == 0 and g == 0:
            continue
        f = 2 * h / (t + g)
        scores.append(f)
        weighted += t * f
    return sum(scores) / len(scores), 2 * all_hits / (all_true + all_guessed), weighted / all_true


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        truth = [int(x) for x in data[at:at + n]]
        at += n
        guess = [int(x) for x in data[at:at + n]]
        at += n
        print("%.6f %.6f %.6f" % three_f1_averages(truth, guess, k))


main()
