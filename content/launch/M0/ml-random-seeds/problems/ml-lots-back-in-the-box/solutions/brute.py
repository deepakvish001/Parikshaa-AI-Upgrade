import sys
import numpy  # only for the random picks


def main():
    lines = sys.stdin.read().strip().split("\n")
    for text in lines[1:]:
        n, k, back, seed = [int(w) for w in text.split()]
        if back == 0 and n < k:
            print("0 0")
            continue
        picks = numpy.random.default_rng(seed).choice(n, size=k, replace=(back == 1)).tolist()
        ticked = [False] * n
        fresh = 0
        for p in picks:
            if not ticked[p]:
                ticked[p] = True
                fresh += 1
        print(" ".join([str(k), str(fresh)] + [str(p) for p in picks]))


main()
