import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, height, width, classes = (int(x) for x in data[at:at + 4])
        mode, fill = data[at + 4], int(data[at + 5])
        at += 6
        photos = []
        for _ in range(n):
            photos.append([int(x) for x in data[at:at + height * width]])
            at += height * width
        labels = [int(x) for x in data[at:at + n]]
        at += n
        partner = [int(x) for x in data[at:at + n]]
        at += n
        for i in range(n):
            r, c, h, w = (int(x) for x in data[at:at + 4])
            at += 4
            new, taken = [], 0
            for place in range(height * width):
                y, x = divmod(place, width)
                down = y - (r - h // 2)
                right = x - (c - w // 2)
                if 0 <= down < h and 0 <= right < w:
                    taken += 1
                    new.append(photos[partner[i]][place] if mode == "swap" else fill)
                else:
                    new.append(photos[i][place])
            target = [0.0] * classes
            if mode == "swap":
                target[labels[i]] += (height * width - taken) / (height * width)
                target[labels[partner[i]]] += taken / (height * width)
            else:
                target[labels[i]] = 1.0
            print(" ".join(map(str, new)))
            print(" ".join("%.8f" % v for v in target))


main()
