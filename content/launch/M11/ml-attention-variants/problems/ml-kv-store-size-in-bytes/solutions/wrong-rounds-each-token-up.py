import sys
import numpy as np


def store_size(m, batch, tokens, limit):
    numbers = m["latent"] if m["latent"] > 0 else 2 * m["groups"] * m["size"]
    bits = (batch * numbers * m["bits"] + 7) // 8 * 8
    full, short = m["full"], m["layers"] - m["full"]
    places = full * tokens + short * min(tokens, m["window"])
    size = (bits * places + 7) // 8
    fit = 8 * limit // bits
    if fit < m["layers"] * m["window"]:
        most = fit // m["layers"]
    elif full == 0:
        most = -1
    else:
        most = (fit - short * m["window"]) // full
    return size, most


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    names = ["layers", "full", "window", "heads", "size", "groups", "latent", "bits"]
    at = 1
    for _ in range(data[0]):
        m = dict(zip(names, data[at:at + 8]))
        batch, tokens, limit = data[at + 8:at + 11]
        at += 11
        size, most = store_size(m, batch, tokens, limit)
        print(int(size), int(most))


main()
