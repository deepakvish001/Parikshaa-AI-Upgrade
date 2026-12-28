import sys


def inside(w, H, W, sh, sw):
    kh, kw = len(w), len(w[0])
    floor = [[0] * ((W - 1) * sw + kw) for _ in range((H - 1) * sh + kh)]
    for i in range(H):
        for j in range(W):
            for e in range(kh):
                for f in range(kw):
                    floor[i * sh + e][j * sw + f] += w[e][f]
    return [v for row in floor[kh - 1:(H - 1) * sh + 1] for v in row[kw - 1:(W - 1) * sw + 1]]


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        kh, kw, H, W, sh, sw = data[at:at + 6]
        at += 6
        w = [data[at + e * kw:at + (e + 1) * kw] for e in range(kh)]
        at += kh * kw
        seen = inside(w, H, W, sh, sw)
        even = 0
        for a in range(1, kh + 1):
            for b in range(1, kw + 1):
                if len(set(inside(w, kh // a + 3, kw // b + 3, a, b))) == 1:
                    even += 1
        if seen:
            print(min(seen), max(seen), seen.count(max(seen)), even)
        else:
            print(0, 0, 0, even)


main()
