import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 0

    def take():
        nonlocal pos
        pos += 1
        return data[pos - 1]

    m, q = take(), take()
    shelves = []
    for _ in range(m):
        c = take()
        shelves.append([take() for _ in range(c)])
    for _ in range(q):
        kind = take()
        i = take() - 1
        if kind == 1:
            j = take() - 1
            shelves[i] = list(shelves[j])
        elif kind == 2:
            j, k = take() - 1, take() - 1
            shelves[j] = list(shelves[k])
            shelves[i] = list(shelves[j])
        elif kind == 3:
            j, p, v = take() - 1, take(), take()
            shelves[i] = list(shelves[j])
            shelves[i][p % len(shelves[i])] = v
        else:
            p, v = take(), take()
            shelves[i][p % len(shelves[i])] = v
    for s in shelves:
        print(len(s), *s)


main()
