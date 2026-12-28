import sys


def honest_test(tickets, season, first, ahead, stride):
    sums = [0.0] * 4
    rounds = 0
    e = first
    while e + ahead <= len(tickets):
        known = tickets[:e]
        steps = [abs(known[i] - known[i - season]) for i in range(season, e)]
        scale = sum(steps) / len(steps)
        if scale > 0:
            rounds += 1
            rhythm = known[-season:]
            slope = (known[-1] - known[0]) / (e - 1)
            for j in range(ahead):
                true = tickets[e + j]
                guesses = [known[-1], rhythm[j % season], sum(known) / e, known[-1] + (j + 1) * slope]
                for k in range(4):
                    sums[k] += abs(true - guesses[k]) / ahead / scale
        e += stride
    if rounds == 0:
        return -1, [0.0] * 4
    scores = [v / rounds for v in sums]
    for k in range(4):
        if scores[k] <= min(scores) + 1e-9:
            return k, scores


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, season, first, ahead, stride = [int(v) for v in data[at:at + 5]]
        at += 5
        tickets = [int(v) for v in data[at:at + n]]
        at += n
        best, scores = honest_test(tickets, season, first, ahead, stride)
        print(best, " ".join("%.7f" % v for v in scores))


main()
