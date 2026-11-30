import sys


def fare(km):
    # Slab 1: the first 2 km cost a flat 30.
    if km <= 2:
        cost = 30  # viz: flat
    # Slab 2: km 3 to 10 cost 15 each, on top of the 30.
    elif km <= 10:
        cost = 30 + (km - 2) * 15  # viz: middle
    # Slab 3: the first 10 km cost 30 + 8 * 15 = 150, then 12 for each km after 10.
    else:
        cost = 30 + 8 * 15 + (km - 10) * 12  # viz: long
    return cost


def solve(tokens, out):
    # One test case: read one ride, print its fare.
    km = int(next(tokens))
    answer = fare(km)
    out.append(str(answer))  # viz: print


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
