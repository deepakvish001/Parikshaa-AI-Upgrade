import sys


def collect_evens(v):
    # A NEW list with the even values of v, in the same order. v is not changed.
    evens = []
    for i in range(len(v)):
        x = v[i]
        if x % 2 != 0:
            continue  # viz: skip
        evens.append(x)  # viz: keep
    return evens


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    evens = collect_evens(v)
    sys.stdout.write(str(len(evens)) + "\n" + " ".join(map(str, evens)) + "\n")


main()
