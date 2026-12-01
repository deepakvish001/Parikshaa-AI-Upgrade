import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    types = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the fewest minutes the oven needs to bake all n batches
    print(ans)


main()
