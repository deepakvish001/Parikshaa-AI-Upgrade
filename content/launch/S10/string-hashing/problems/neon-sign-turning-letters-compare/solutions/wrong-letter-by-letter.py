import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    letters = [ord(c) - 97 for c in data[2]]
    at = 3
    for _ in range(q):
        kind, x, y, z = (int(v) for v in data[at:at + 4])
        at += 4
        if kind == 1:
            for i in range(x - 1, y):
                letters[i] = (letters[i] + z) % 26
        else:
            first = letters[x - 1:x - 1 + z]
            second = letters[y - 1:y - 1 + z]
            if first == second:
                print(2)
            elif len(set((u - v) % 26 for u, v in zip(first, second))) == 1:
                print(1)
            else:
                print(0)


main()
