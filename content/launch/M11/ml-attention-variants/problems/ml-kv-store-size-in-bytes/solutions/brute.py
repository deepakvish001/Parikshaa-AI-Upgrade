import sys


def bytes_for(m, batch, tokens):
    bits = 0
    for layer in range(m["layers"]):
        kept = tokens
        if layer >= m["full"] and kept > m["window"]:
            kept = m["window"]
        if m["latent"] > 0:
            numbers = m["latent"]
        else:
            numbers = m["groups"] * m["size"] + m["groups"] * m["size"]
        bits += batch * kept * numbers * m["bits"]
    whole = bits // 8
    if bits % 8:
        whole += 1
    return whole


def store_size(m, batch, tokens, limit):
    n = 0
    while bytes_for(m, batch, n + 1) <= limit:
        n += 1
        if m["full"] == 0 and n >= m["window"]:
            n = -1
            break
    return bytes_for(m, batch, tokens), n


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    names = ["layers", "full", "window", "heads", "size", "groups", "latent", "bits"]
    at = 1
    for _ in range(data[0]):
        m = dict(zip(names, data[at:at + 8]))
        batch, tokens, limit = data[at + 8:at + 11]
        at += 11
        a, b = store_size(m, batch, tokens, limit)
        print(a, b)


main()
