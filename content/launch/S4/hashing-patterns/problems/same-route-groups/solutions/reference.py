import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    groups = {}   # signature -> number of commuters with exactly that set of stops
    best = 0
    pos = 1
    for t in range(n):
        k = int(data[pos])
        stops = [int(x) for x in data[pos + 1:pos + 1 + k]]
        pos += 1 + k
        # Order and repeats do not matter: sort the distinct stops, join them with spaces.
        key = " ".join(map(str, sorted(set(stops))))   # viz: key
        groups[key] = groups.get(key, 0) + 1
        best = max(best, groups[key])   # viz: add
    print(len(groups), best)


main()
