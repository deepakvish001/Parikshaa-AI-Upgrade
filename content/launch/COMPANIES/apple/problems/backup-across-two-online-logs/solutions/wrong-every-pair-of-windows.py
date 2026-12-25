import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, setup, need = data[:4]
    pairs = list(zip(data[4::2], data[5::2]))
    for s, e in pairs[:n]:
        for t, f in pairs[n:]:
            low = s if s > t else t
            high = e if e < f else f
            useful = high - low - setup
            if useful > 0:
                if useful >= need:
                    print(low + setup + need)
                    return
                need -= useful
    print(-1)


main()
