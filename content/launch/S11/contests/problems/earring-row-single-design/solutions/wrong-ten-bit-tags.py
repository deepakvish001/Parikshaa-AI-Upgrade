import sys


def lonely_designs(n, design, q, queries):
    # design[0..n-1]; queries is a list of (l, r), positions from 1. Return a list of q answers.
    import random
    tag = {}
    name = {}
    prefix = [0] * (n + 1)
    for i, x in enumerate(design):
        t = tag.get(x)
        if t is None:
            t = tag[x] = random.randrange(1, 1024)
            name[t] = x
        prefix[i + 1] = prefix[i] ^ t
    answers = []
    for l, r in queries:
        mix = prefix[r] ^ prefix[l - 1]
        answers.append(name.get(mix, -1) if mix else 0)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    design = data[2:2 + n]
    rest = data[2 + n:]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, lonely_designs(n, design, q, queries))))


main()
