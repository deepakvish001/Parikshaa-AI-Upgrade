import sys


def top_stones(n, row, parts):
    # parts: list of (l, r). Return a string with one colour per part.
    asked = {}
    for index, (l, r) in enumerate(parts):
        asked.setdefault(r - l + 1, []).append((index, l - 1))
    needed = set()
    for d in asked:
        while d and d not in needed:
            needed.add(d)
            d ^= 1 << (d.bit_length() - 1)
    tops = ["0"] * len(parts)

    def walk(d, bits):
        # bit s of bits is the top pebble of the tower of height d that starts at pebble s
        if d in asked:
            data = bits.to_bytes(n // 8 + 1, "little")
            for index, s in asked[d]:
                tops[index] = "1" if data[s >> 3] >> (s & 7) & 1 else "0"  # viz: read
        for k in range(d.bit_length(), 17):
            child = d | 1 << k
            if child in needed:
                walk(child, bits ^ (bits >> (1 << k)))

    walk(0, int(row[::-1], 2))
    return "".join(tops)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parts = [(int(data[3 + 2 * k]), int(data[4 + 2 * k])) for k in range(q)]
    print(top_stones(n, data[2], parts))


main()
