import sys


def collect_evens(v):
    # Return a NEW list with the even values of v, in the same order.
    evens = []
    # TODO: your code here
    return evens


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    evens = collect_evens(v)
    sys.stdout.write(str(len(evens)) + "\n" + " ".join(map(str, evens)) + "\n")


main()
