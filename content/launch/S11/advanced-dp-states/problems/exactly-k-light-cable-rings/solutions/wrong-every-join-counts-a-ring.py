import sys


def count_rings(h, w, k, floor):
    # Return the number of ways modulo 998244353.
    MOD = 998244353
    # key = profile * 32 + rings; profile has w+1 plugs of 2 bits: 0 none, 1 left end, 2 right end
    ways = {0: 1}
    for r in range(h):
        ways = {((key >> 5) << 2 << 5) | (key & 31): v for key, v in ways.items()}
        for c in range(w):
            free = floor[r][c] == "."
            right = c + 1 < w and floor[r][c + 1] == "."
            down = r + 1 < h and floor[r + 1][c] == "."
            shift = 2 * c + 5
            new = {}

            def put(key, value):
                new[key] = (new.get(key, 0) + value) % MOD

            for key, value in ways.items():
                x = key >> shift & 3
                y = key >> shift + 2 & 3
                base = key - (x << shift) - (y << shift + 2)
                if not free:
                    if not x and not y:
                        put(base, value)
                elif not x and not y:
                    if right and down:
                        put(base + (1 << shift) + (2 << shift + 2), value)
                elif not x or not y:
                    if down:
                        put(base + ((x + y) << shift), value)
                    if right:
                        put(base + ((x + y) << shift + 2), value)
                elif x == 1 and y == 1:
                    depth, at = 1, shift + 2
                    while depth:
                        at += 2
                        plug = base >> at & 3
                        depth += (plug == 1) - (plug == 2)
                    put(base - (1 << at), value)
                elif x == 2 and y == 2:
                    depth, at = 1, shift
                    while depth:
                        at -= 2
                        plug = base >> at & 3
                        depth += (plug == 2) - (plug == 1)
                    put(base + (1 << at), value)
                elif x == 2:
                    if (key & 31) < k:
                        put(base + 1, value)
                elif (key & 31) < k:
                    put(base + 1, value)  # the two ends of one cable meet: a ring closes
            ways = new  # viz: tile
    return ways.get(k, 0)


def main():
    data = sys.stdin.read().split()
    h, w, k = int(data[0]), int(data[1]), int(data[2])
    print(count_rings(h, w, k, data[3:3 + h]))


main()
