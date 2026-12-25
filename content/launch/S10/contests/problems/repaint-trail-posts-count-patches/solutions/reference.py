import sys


def paint_patches(n, posts, orders):
    # orders: (kind, l, r, table) where table is "" for kind 2. Return the answers of kind 2.
    # bit i of colour[c] says that post i has colour c; big integers work on 64 posts at once
    colour = [int("".join("1" if x == c else "0" for x in reversed(posts)), 2) for c in "RGB"]
    answers = []
    for kind, l, r, table in orders:
        if kind == 1:
            mask = ((1 << (r - l + 1)) - 1) << (l - 1)
            parts = [c & mask for c in colour]
            colour = [c ^ p for c, p in zip(colour, parts)]
            for old in range(3):
                colour["RGB".index(table[old])] |= parts[old]  # viz: paint
        else:
            red, green, blue = colour
            same = (red & (red >> 1)) | (green & (green >> 1)) | (blue & (blue >> 1))
            pairs = ((1 << (r - l)) - 1) << (l - 1)
            answers.append(r - l + 1 - (same & pairs).bit_count())  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    orders = []
    at = 3
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        table = ""
        if kind == 1:
            table = data[at]
            at += 1
        orders.append((kind, l, r, table))
    print("\n".join(map(str, paint_patches(n, data[2], orders))))


main()
