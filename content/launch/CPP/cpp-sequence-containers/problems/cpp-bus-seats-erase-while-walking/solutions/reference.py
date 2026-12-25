import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    p = 1
    bus = []
    for _ in range(q):
        if data[p] == "1":
            bus.append((int(data[p + 1]), int(data[p + 2])))
            p += 3
        else:
            s = int(data[p + 1])
            p += 2
            out = [t for t, d in bus if d == s]
            bus = [(t, d) for t, d in bus if d != s]
            print(*([len(out)] + out + [len(bus)]))
    print(*(["inside"] + [t for t, _ in bus]))


main()
