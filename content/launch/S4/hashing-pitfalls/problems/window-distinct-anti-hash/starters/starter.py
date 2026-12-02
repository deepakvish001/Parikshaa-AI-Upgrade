import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, w = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    out = []
    # TODO: for every window a[s..s+w-1], append how many different cards it has
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
