import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    labels = data[1:n + 1]
    targets = data[n + 1:]
    spare = [None] * n
    for label, target in zip(labels, targets):
        spare[int(target)] = label
    print(" ".join(spare))


main()
