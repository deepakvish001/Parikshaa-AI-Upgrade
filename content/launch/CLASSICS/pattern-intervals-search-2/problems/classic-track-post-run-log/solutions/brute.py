import sys


def main():
    data = sys.stdin.read().split()
    posts = [int(x) for x in data[1:]]
    starts = [x for x in posts if x - 1 not in posts]
    ends = [x for x in posts if x + 1 not in posts]
    print(len(starts))
    for a, b in zip(starts, ends):
        print(a if a == b else str(a) + ".." + str(b))


main()
