import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, w, c, s = (int(x) for x in data[at:at + 4])
        at += 4
        photo = []
        for _ in range(h):
            row = []
            for _ in range(w):
                row.append(data[at:at + c])
                at += c
            photo.append(row)
        for _ in range(s):
            kind = data[at]
            at += 1
            high, wide = len(photo), len(photo[0])
            if kind == "crop":
                top, left, bh, bw = (int(x) for x in data[at:at + 4])
                at += 4
                photo = [[photo[top + i][left + j] for j in range(bw)] for i in range(bh)]
            elif kind == "mirror":
                photo = [[photo[i][wide - 1 - j] for j in range(wide)] for i in range(high)]
            elif kind == "turn":
                for _ in range(int(data[at]) % 4):
                    high, wide = len(photo), len(photo[0])
                    photo = [[photo[high - 1 - j][i] for j in range(high)] for i in range(wide)]
                at += 1
            else:
                p, v = int(data[at]), data[at + 1]
                at += 2
                fill = [v] * c
                new = []
                for i in range(-p, high + p):
                    new.append([photo[i][j] if 0 <= i < high and 0 <= j < wide else fill for j in range(-p, wide + p)])
                photo = new
        print(len(photo), len(photo[0]), c)
        for row in photo:
            print(" ".join(" ".join(pixel) for pixel in row))


main()
