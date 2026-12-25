import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k = data[0], data[1]
    w = data[2:]
    total = sum(w)
    best = 10**18
    for s in range(min(n, 30)):
        line = w[s:] + w[:s]
        at = 0
        left = total
        value = 0
        for gate in range(k, 0, -1):
            got = line[at]
            at += 1
            while gate > 1 and n - at > gate - 1 and got + line[at] / 2 <= left / gate:
                got += line[at]
                at += 1
            if gate == 1:
                got = left
            left -= got
            value += got * got
        best = min(best, value)
    print(best)


main()
