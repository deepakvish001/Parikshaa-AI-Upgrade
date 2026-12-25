import sys


def main():
    data = sys.stdin.read().split()
    d, ks = int(data[0]), [int(x) for x in data[2:]]
    need = max(ks)
    found = []
    level = [str(c) for c in range(1, 10)]
    while len(found) < need:
        found += level
        grown = []
        for t in level:
            for c in range(10):
                if abs(int(t[-1]) - c) >= d:
                    grown.append(t + str(c))
            if len(grown) >= need:
                break
        level = grown
    for k in ks:
        print(found[k - 1])


main()
