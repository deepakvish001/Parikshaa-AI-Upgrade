import sys


def main():
    blocks = []
    for ch in sys.stdin.read().strip():
        if blocks and blocks[-1][0].lower() == ch.lower() and blocks[-1][1] < 9:
            blocks[-1][1] += 1
        else:
            blocks.append([ch, 1])
    for c, size in blocks:
        sys.stdout.write(c * size if size < 3 else str(size) + c)
    print()


main()
