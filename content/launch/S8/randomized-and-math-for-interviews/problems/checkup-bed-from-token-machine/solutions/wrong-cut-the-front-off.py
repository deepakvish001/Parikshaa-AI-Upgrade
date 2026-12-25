import sys


def draw_beds(m, n, tokens):
    # Return the list of chosen beds, in order.
    group, whole = 0, 1
    while whole < n:
        whole *= m
        group += 1
    limit = whole - whole % n
    beds = []
    while group <= len(tokens):
        value = 0
        for i in range(group):
            value = value * m + tokens[i] - 1
        if value < limit:
            beds.append(value % n + 1)
        tokens = tokens[group:]
    return beds


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    beds = draw_beds(data[0], data[1], data[3:])
    print(len(beds))
    if beds:
        print(*beds)


main()
