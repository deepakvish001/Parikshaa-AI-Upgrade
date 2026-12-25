import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    lamps = []
    for j in range(q):
        kind, a, b = (int(x) for x in data[1 + 3 * j:4 + 3 * j])
        if kind == 1:
            lamps.append([a, b, True])
        elif kind == 2:
            lamps[a - 1][2] = False
        else:
            total = 0
            for p, r, on in lamps:
                if on and a >= r and (a - r) % p == 0:
                    total += 1
            print(total)


main()
