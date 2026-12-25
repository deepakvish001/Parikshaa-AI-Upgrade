import sys


def main():
    words = sys.stdin.read().split()
    grams, m = int(words[0]), int(words[1])
    out = []
    for i in range(m):
        kind, x = words[2 + 3 * i], int(words[3 + 3 * i])
        out.append(f"counter {i + 1} got {grams}")
        if kind == "add":
            grams += x
        elif kind == "take":
            grams = max(grams - x, 0)
        else:
            grams = min(grams, x)
    out.append(f"final {grams}")
    print("\n".join(out))


main()
