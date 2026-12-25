import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n, phrases = int(data[0]), data[2:]
    letters = [c for c in "SRGMPDN" if c not in phrases]
    seen = set()
    for wheel in itertools.product(letters, repeat=n):
        text = "".join(wheel)
        long = text * (15 // n + 2)
        if any(p in long for p in phrases):
            continue
        seen.add(min(text[i:] + text[:i] for i in range(n)))
    print(len(seen) % 1000000007)


main()
