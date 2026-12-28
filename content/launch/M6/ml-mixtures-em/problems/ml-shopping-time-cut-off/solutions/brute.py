import sys
import math

STRIPS = 2000


def tail(a):
    """log P(Z > a), and the mean and variance of Z - a when Z > a."""
    if a > 1:
        lo, hi, power, out = 0.0, 45.0 / a, lambda u: -a * u - u * u / 2, -a * a / 2
    else:
        top = max(0.0, -a)
        lo, hi, power, out = max(0.0, top - 12), top + 12, lambda u: -(u + a) ** 2 / 2, 0.0
    step = (hi - lo) / STRIPS
    us = [lo + step * i for i in range(STRIPS + 1)]
    ws = [math.exp(power(u)) * (1 if i in (0, STRIPS) else 4 if i % 2 else 2) for i, u in enumerate(us)]
    mass = sum(ws)
    mean = sum(w * u for w, u in zip(ws, us)) / mass
    var = sum(w * (u - mean) ** 2 for w, u in zip(ws, us)) / mass
    return out + math.log(mass * step / 3 / math.sqrt(2 * math.pi)), mean, var


def fit_cut_times(known, cuts, mu, sigma, rounds):
    n = len(known) + len(cuts)
    for _ in range(rounds):
        guess = [(x, 0.0) for x in known]
        for c in cuts:
            _, d, w = tail((c - mu) / sigma)
            guess.append((c + sigma * d, sigma * sigma * w))
        mu = sum(m for m, _ in guess) / n
        sigma = math.sqrt(max(1e-6, sum((m - mu) ** 2 + v for m, v in guess) / n))
    score = sum(-((x - mu) / sigma) ** 2 / 2 - math.log(sigma * math.sqrt(2 * math.pi)) for x in known)
    return mu, sigma, score + sum(tail((c - mu) / sigma)[0] for c in cuts)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, mu, sigma = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        times = data[at + 4:at + 4 + n]
        at += 4 + n
        known = [float(x) for x in times if x[-1] != "+"]
        cuts = [float(x[:-1]) for x in times if x[-1] == "+"]
        print("%.6f %.6f %.6f" % fit_cut_times(known, cuts, mu, sigma, rounds))


main()
