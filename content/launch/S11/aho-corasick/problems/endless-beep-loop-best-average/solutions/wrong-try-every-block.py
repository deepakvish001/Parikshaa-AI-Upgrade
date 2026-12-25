import sys
import itertools
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    words = data[2::2]
    score = [int(x) for x in data[3::2]]
    states = len({w[:i] for w in words for i in range(len(w) + 1)})
    longest = max(len(w) for w in words)
    best = None
    for length in range(1, states + 1):
        for letters in itertools.product("abcdef"[:k], repeat=length):
            block = "".join(letters)
            text = block * (longest // length + 2)
            total = 0
            for word, points in zip(words, score):
                for start in range(length):
                    if text.startswith(word, start):
                        total += points
            value = Fraction(total, length)
            if best is None or value > best:
                best = value
    print(best.numerator, best.denominator)


main()
