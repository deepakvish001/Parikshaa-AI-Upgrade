import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    c = data[2:]
    for size in range(n, 0, -1):
        seen = {}
        for start in range(n - size + 1):
            names = {}
            shape = []
            for x in c[start:start + size]:
                if x not in names:
                    names[x] = len(names)
                shape.append(names[x])
            seen.setdefault(tuple(shape), []).append(start)
        good = [places[0] for places in seen.values() if len(places) >= k]
        if good:
            print(size, min(good) + 1)
            return


main()
