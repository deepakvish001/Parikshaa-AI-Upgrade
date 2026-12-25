import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    charms = data[3:]
    seen = set()
    for ring in product("abcdefghijklmnopqrstuvwxyz"[:k], repeat=n):
        ring = "".join(ring)
        name = min(ring[i:] + ring[:i] for i in range(n))
        if name in seen:
            continue
        luck = 0
        for start in range(n):
            for charm in charms:
                if all(ring[(start + i) % n] == x for i, x in enumerate(charm)):
                    luck += 1
        if luck % 2 == 0:
            seen.add(name)
    print(len(seen) % 1000000007)


main()
