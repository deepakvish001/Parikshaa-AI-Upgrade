import sys


BITS = {}
for number in range(-8, 8):
    rest, text = number + 16 if number < 0 else number, ""
    for worth in (8, 4, 2, 1):
        text += "1" if rest >= worth else "0"
        rest -= worth if rest >= worth else 0
    BITS[number] = text
BACK = {text: number for number, text in BITS.items()}


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, scale = int(data[at]), float(data[at + 1])
        q = [int(a) for a in data[at + 2:at + 2 + n]]
        v = [int(a) for a in data[at + 2 + n:at + 2 + 2 * n]]
        at += 2 + 2 * n
        packed = []
        for i in range(0, n, 2):
            high = BITS[q[i + 1]] if i + 1 < n else "0000"
            packed.append(high + BITS[q[i]])
        weights = []
        for text in packed:
            weights.append(BACK[text[4:]])
            weights.append(BACK[text[:4]])
        weights = weights[:n]
        total = 0
        for a, b in zip(weights, v):
            total += a * b
        print(" ".join(str(int(text, 2)) for text in packed))
        print(" ".join(str(a) for a in weights))
        print("%.6f" % (total * scale))


main()
