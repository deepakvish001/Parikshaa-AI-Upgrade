import sys


def pieces(side, step):
    whole, left = divmod(side, step)
    return whole + (1 if left else 0)


def one_photo(H, W, f, z, p, blocks, heads, size, room):
    h, w = pieces(H, f), pieces(W, f)
    saved = 3 * H * W / (z * h * w)
    tokens, memory = [], 0
    a, b = h, w
    for layers in blocks:
        count = pieces(a, p) * pieces(b, p)
        tokens.append(count)
        for _ in range(layers):
            memory += heads * count * count * size
        a, b = pieces(a, 2), pieces(b, 2)
    return h, w, saved, tokens, memory, room // memory


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, f, z, p, L, heads, size, room = map(int, data[at:at + 8])
        at += 8
        blocks = [int(v) for v in data[at:at + L]]
        at += L
        for _ in range(N):
            H, W = int(data[at]), int(data[at + 1])
            at += 2
            h, w, saved, tokens, memory, fits = one_photo(H, W, f, z, p, blocks, heads, size, room)
            print(h, w, "%.6f" % saved, *tokens, memory, fits)


main()
