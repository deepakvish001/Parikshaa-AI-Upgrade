import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    names, water, cap = [], [], []
    for i in range(n):
        names.append(data[2 + 3 * i])
        water.append(int(data[3 + 3 * i]))
        cap.append(int(data[4 + 3 * i]))
    for r in data[2 + 3 * n:]:
        after = [w + int(r) for w in water]
        spilled = sum(max(0, w - c) for w, c in zip(after, cap))
        water = [max(0, min(w, c)) for w, c in zip(after, cap)]
        full = sum(1 for w, c in zip(water, cap) if w == c)
        print(full, spilled)
    for name, w in zip(names, water):
        print(name, w)


main()
