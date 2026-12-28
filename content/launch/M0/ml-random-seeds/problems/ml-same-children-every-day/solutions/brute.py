import sys
import numpy  # only for the random picks


def main():
    words = [int(w) for w in sys.stdin.read().split()]
    for c in range(words[0]):
        seed, days, n, k = words[1 + 4 * c:5 + 4 * c]
        plan = []
        for day in range(days):
            stream = numpy.random.default_rng(seed)
            for _ in range(day):
                stream.choice(n, size=k, replace=False)
            plan.append(stream.choice(n, size=k, replace=False).tolist())
        helped = [0] * n
        for row in plan:
            for child in row:
                helped[child] = 1
        print(sum(helped))
        for row in plan:
            print(" ".join(str(child) for child in row))


main()
