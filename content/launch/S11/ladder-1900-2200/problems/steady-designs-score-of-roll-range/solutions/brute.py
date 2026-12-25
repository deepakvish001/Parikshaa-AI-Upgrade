import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    c = data[2:2 + n]
    for k in range(q):
        l, r = data[2 + n + 2 * k], data[3 + n + 2 * k]
        counts = {}
        for design in c[l - 1:r]:
            counts[design] = counts.get(design, 0) + 1
        score = 0
        for place, times in enumerate(sorted(counts.values(), reverse=True), 1):
            if times >= place:
                score = place
        print(score)


main()
