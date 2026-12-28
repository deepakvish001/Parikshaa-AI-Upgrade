import sys
import math


def listen_to_code(mu, logvar, kl_line, var_line):
    n, k = len(mu), len(mu[0])
    prices, states = [], []
    for j in range(k):
        total = 0.0
        for i in range(n):
            log_var = min(10.0, max(-20.0, logvar[i][j]))
            var = math.exp(log_var)
            # mean of z^2 / 2 minus mean of (z - mu)^2 / (2 var), minus log of the spread
            total += (var + mu[i][j] ** 2) / 2 - 0.5 - log_var / 2
        price = total / n
        centre = sum(mu[i][j] for i in range(n)) / n
        spread = sum((mu[i][j] - centre) ** 2 for i in range(n)) / n
        prices.append(price)
        if price < kl_line:
            states.append(0)
        elif spread < var_line:
            states.append(1)
        else:
            states.append(2)
    return prices, states


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, k = int(next(data)), int(next(data))
        kl_line, var_line = float(next(data)), float(next(data))
        mu = [[float(next(data)) for _ in range(k)] for _ in range(n)]
        logvar = [[float(next(data)) for _ in range(k)] for _ in range(n)]
        prices, states = listen_to_code(mu, logvar, kl_line, var_line)
        for price, state in zip(prices, states):
            print("%.6f %d" % (price, state))


main()
