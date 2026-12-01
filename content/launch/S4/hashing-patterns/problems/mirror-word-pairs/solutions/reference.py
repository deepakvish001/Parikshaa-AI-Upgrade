import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:1 + n]
    seen = {}   # word -> how many earlier slips hold exactly this word
    pairs = 0
    for j in range(n):
        w = words[j]
        r = w[::-1]
        # Count first: every earlier slip that holds r makes a mirror pair with slip j.
        pairs += seen.get(r, 0)   # viz: look
        # Then add slip j, so it can pair only with later slips (never with itself).
        seen[w] = seen.get(w, 0) + 1   # viz: add
    print(pairs)


main()
