import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    seen = set()    # the numbers on the cards read so far
    found = set()   # each jodi found so far, kept as its smaller number
    for x in a:
        need = t - x   # the partner x needs; Python ints never overflow
        if need in seen:
            found.add(min(x, need))   # viz: hit
        seen.add(x)   # viz: look
    print(len(found))


main()
