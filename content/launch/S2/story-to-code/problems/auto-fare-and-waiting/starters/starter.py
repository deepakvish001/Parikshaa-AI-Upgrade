import sys


def fare_of(d, w):
    # Return the fare of one ride: d metres and w waiting minutes.
    # TODO: your code here
    return 0


def ride_fares(dist, wait):
    # Return a new list: box i holds the fare of ride i. Tip: call fare_of.
    t = len(dist)
    fares = [0] * t
    # TODO: your code here
    return fares


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    dist = [0] * t
    wait = [0] * t
    for i in range(t):
        dist[i] = int(data[1 + 2 * i])
        wait[i] = int(data[2 + 2 * i])
    fares = ride_fares(dist, wait)
    sys.stdout.write(" ".join(map(str, fares)) + "\n")


main()
