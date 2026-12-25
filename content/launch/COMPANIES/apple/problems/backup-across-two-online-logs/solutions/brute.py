import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, setup, need = data[:4]
    pairs = list(zip(data[4::2], data[5::2]))
    shared = []
    for s, e in pairs[:n]:
        for t, f in pairs[n:]:
            if max(s, t) < min(e, f):
                shared.append((max(s, t), min(e, f)))
    for low, high in sorted(shared):
        useful = max(0, high - low - setup)
        if useful >= need:
            print(low + setup + need)
            return
        need -= useful
    print(-1)


main()
