import sys
import numpy  # only for the stream of random numbers


def main():
    words = sys.stdin.read().split()
    for c in range(int(words[0])):
        seed, k, lo, hi = [int(w) for w in words[1 + 4 * c:5 + 4 * c]]
        stream = numpy.random.default_rng(seed).integers(lo, hi, size=2 * k).tolist()
        early, late = [], []
        for place, value in enumerate(stream):
            if place < k:
                early.append(str(value))
            else:
                late.append(str(value))
        print(" ".join(early))
        print(" ".join(early))
        print(" ".join(late))


main()
