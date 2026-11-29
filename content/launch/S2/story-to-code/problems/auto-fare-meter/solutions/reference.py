import sys


def fare_of(d, w):
    # Base fare 30 covers the first 1500 m. Every started km after that costs 15.
    km = 0
    if d > 1500:
        km = (d - 1500 + 999) // 1000  # viz: km
    # The first 5 waiting minutes are free; every later minute costs 1.
    late = 0
    if w > 5:
        late = w - 5
    fare = 30 + 15 * km + late  # viz: price
    return fare


def ride_fares(dist, wait):
    t = len(dist)
    fares = [0] * t
    for i in range(t):
        fares[i] = fare_of(dist[i], wait[i])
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
