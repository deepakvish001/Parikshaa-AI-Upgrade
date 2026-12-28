import sys


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(n):
        nonlocal at
        at += n
        return data[at - n:at]

    for _ in range(int(take(1)[0])):
        N, C, H, W, L, pad = map(int, take(6))
        first = C
        x = [[[[float(v) for v in take(W)] for _ in range(H)] for _ in range(C)] for _ in range(N)]
        reach = [{c} for c in range(C)]
        for _ in range(L):
            M, g, kh, kw = map(int, take(4))
            inside, each = C // g, M // g
            w = [[[[float(v) for v in take(kw)] for _ in range(kh)] for _ in range(inside)] for _ in range(M)]
            b = [float(v) for v in take(M)]
            oh, ow = H + 2 * pad - kh + 1, W + 2 * pad - kw + 1
            new_reach = []
            result = [[] for _ in range(N)]
            for spot in range(M):
                group, place = spot % g, spot // g
                old = group * each + place
                sources = range(group * inside, (group + 1) * inside)
                new_reach.append(set().union(*(reach[c] for c in sources)))
                for n in range(N):
                    sheet = []
                    for r in range(oh):
                        row = []
                        for s in range(ow):
                            total = b[old]
                            for c, source in enumerate(sources):
                                for i in range(kh):
                                    for j in range(kw):
                                        y, z = r + i - pad, s + j - pad
                                        if 0 <= y < H and 0 <= z < W:
                                            total += w[old][c][i][j] * x[n][source][y][z]
                            row.append(total)
                        sheet.append(row)
                    result[n].append(sheet)
            x, reach, C, H, W = result, new_reach, M, oh, ow
        for photo in x:
            for sheet in photo:
                for row in sheet:
                    print(" ".join("%.6f" % v for v in row))
        for have in reach:
            print(" ".join("1" if c in have else "0" for c in range(first)))


main()
