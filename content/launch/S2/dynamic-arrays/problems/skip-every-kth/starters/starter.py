import sys


def skip_every_kth(v, k):
    # Return a NEW list without the k-th, 2k-th, ... values (positions counted from 1).
    kept = []
    # TODO: your code here
    return kept


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(t) for t in data[2:2 + n]]
    kept = skip_every_kth(v, k)
    sys.stdout.write(str(len(kept)) + "\n" + " ".join(map(str, kept)) + "\n")


main()
