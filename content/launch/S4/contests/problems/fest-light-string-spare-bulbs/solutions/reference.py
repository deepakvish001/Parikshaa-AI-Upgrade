import sys


def kept_bulbs(s):
    # s is the word of bulb colours. Return the word that remains.
    first, last = {}, {}
    for i, c in enumerate(s):
        if c not in first:
            first[c] = i
        last[c] = i
    kept = []
    for i, c in enumerate(s):
        if first[c] == i or last[c] == i:  # viz: check
            kept.append(c)
    return "".join(kept)


def main():
    s = sys.stdin.read().strip()
    print(kept_bulbs(s))


main()
