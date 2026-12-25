import sys


def patient_wins(files, limits):
    # files[i] and limits[i] describe rack i. Return the number of stretches.
    seen = {0: 1}
    acc = 0
    count = 0
    for f, k in zip(files, limits):
        acc ^= f % (k + 1)
        count += seen.get(acc, 0)
        seen[acc] = seen.get(acc, 0) + 1  # viz: rack
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(patient_wins(data[1:n + 1], data[n + 1:]))


main()
