import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # the item codes on the slips
    out = []
    # TODO: every code, most frequent first, ties by the smaller code, each as often as it appears
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
