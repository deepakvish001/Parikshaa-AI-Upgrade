from numpy.random import default_rng


def main():
    t = int(input())
    for _ in range(t):
        n, times, seed = map(int, input().split())
        marks = [int(x) for x in input().split()]
        table = default_rng(seed).integers(0, n, size=(times, n)).tolist()
        found = []
        for row in table:
            total = 0
            for child in row:
                total += marks[child]
            found.append(total / n)
        found.sort()
        low, high = 0, times - 1
        while high - low > 1:
            low += 1
            high -= 1
        print("%.6f %.6f %.6f" % (found[0], (found[low] + found[high]) / 2, found[-1]))


main()
