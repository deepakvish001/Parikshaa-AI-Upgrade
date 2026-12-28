import sys


def spots(H, W, C, ph, pw):
    # the flat place in the photo of each number of the tokens, in order
    for top in range(0, H, ph):
        for left in range(0, W, pw):
            for r in range(top, top + ph):
                for c in range(left, left + pw):
                    for k in range(C):
                        yield (r * W + c) * C + k


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        op = data[at]
        H, W, C, ph, pw = [int(x) for x in data[at + 1:at + 6]]
        at += 6
        size = H * W * C
        given = data[at:at + size]
        at += size
        if op == "cut":
            flat = [given[s] for s in spots(H, W, C, ph, pw)]
            wide = ph * pw * C
        else:
            flat = [None] * size
            for value, s in zip(given, spots(H, W, C, ph, pw)):
                flat[s] = value
            wide = W * C
        for i in range(0, size, wide):
            out.append(" ".join(flat[i:i + wide]))
    print("\n".join(out))


main()
