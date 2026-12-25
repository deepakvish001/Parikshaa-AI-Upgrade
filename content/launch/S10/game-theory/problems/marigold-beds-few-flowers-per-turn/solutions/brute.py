import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    a = [int(x) for x in data[2:]]
    g = [0]
    for size in range(1, max(a) + 1):
        seen = {g[size - r] for r in range(1, min(k, size) + 1)}
        v = 0
        while v in seen:
            v += 1
        g.append(v)
    total = 0
    for x in a:
        total ^= g[x]
    count, least = 0, 0
    for x in a:
        for r in range(1, min(k, x) + 1):
            if total ^ g[x] ^ g[x - r] == 0:
                count += 1
                if least == 0 or r < least:
                    least = r
    print(count, least)


main()
