import sys


def ratio_stretches(modes):
    # Return the number of neat stretches.
    seen = {0: 1}
    total = pairs = cards = run = 0
    for mode in modes:
        if mode == "K":
            run += 1
            cards += run
        else:
            run = 0
            total += 1 if mode == "U" else -2
        pairs += seen.get(total, 0)
        seen[total] = seen.get(total, 0) + 1  # viz: note
    return pairs - cards


def main():
    data = sys.stdin.read().split()
    print(ratio_stretches(data[1]))


main()
