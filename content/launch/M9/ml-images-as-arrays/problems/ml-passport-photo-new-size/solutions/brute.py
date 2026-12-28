import sys


def place(i, old, new):
    return (2 * i + 1) * old / (2 * new)


def pull(i, old, new):
    q = min(max(place(i, old, new) - 0.5, 0.0), old - 1.0)
    out = []
    for k in range(old):
        w = 1.0 - abs(q - k)
        if w > 0:
            out.append((k, w))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, C, H2, W2 = [int(x) for x in data[at:at + 5]]
        way = data[at + 5]
        at += 6
        img = [int(x) for x in data[at:at + H * W * C]]
        at += H * W * C
        for i in range(H2):
            row = []
            for j in range(W2):
                for c in range(C):
                    if way == "near":
                        a = (2 * i + 1) * H // (2 * H2)
                        b = (2 * j + 1) * W // (2 * W2)
                        v = img[(a * W + b) * C + c]
                    else:
                        v = 0.0
                        for a, wa in pull(i, H, H2):
                            for b, wb in pull(j, W, W2):
                                v += wa * wb * img[(a * W + b) * C + c]
                    row.append("%.6f" % v)
            print(" ".join(row))


main()
