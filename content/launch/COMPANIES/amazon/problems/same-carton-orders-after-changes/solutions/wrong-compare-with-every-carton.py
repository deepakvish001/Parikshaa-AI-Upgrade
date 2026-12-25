import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    seen = []
    for number in range(1, int(data[0]) + 1):
        s = int(data[pos])
        pos += 1
        box = []
        for _ in range(s):
            item, qty = int(data[pos]), int(data[pos + 1])
            pos += 2
            for pair in box:
                if pair[0] == item:
                    pair[1] += qty
                    break
            else:
                box.append([item, qty])
        carton = sorted(p for p in box if p[1] > 0)
        if not carton:
            continue
        for entry in seen:
            if entry[0] == carton:
                entry[1] += 1
                break
        else:
            seen.append([carton, 1, number])
    size, first = 0, 0
    for _, c, f in seen:
        if c > size:
            size, first = c, f
    print(len(seen), size, first)


main()
