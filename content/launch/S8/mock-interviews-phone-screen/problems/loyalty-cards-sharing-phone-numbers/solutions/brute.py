import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cards = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    label = list(range(n))
    for i in range(n):
        for j in range(i):
            if set(cards[i]) & set(cards[j]) and label[j] != label[i]:
                old = label[j]
                for t in range(i + 1):
                    if label[t] == old:
                        label[t] = label[i]
    sizes = {}
    for x in label:
        sizes[x] = sizes.get(x, 0) + 1
    print(len(sizes), max(sizes.values()))


main()
