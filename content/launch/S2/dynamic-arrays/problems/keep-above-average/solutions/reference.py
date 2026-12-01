import sys


def above_average(v):
    # A NEW list with the values strictly above the average, in the same order.
    # x > total / n is tested as x * n > total, so no division and no rounding.
    n = len(v)
    total = 0
    for x in v:
        total += x
    above = []
    for i in range(n):
        x = v[i]
        if x * n > total:
            above.append(x)  # viz: keep
        else:
            continue  # viz: skip
    return above


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    above = above_average(v)
    sys.stdout.write(str(len(above)) + "\n" + " ".join(map(str, above)) + "\n")


main()
