import sys


def main():
    s = sys.stdin.read().strip()

    def go(at):
        if at == len(s):
            return 1
        total = 0
        for size in (2, 3):
            box = s[at:at + size]
            if len(box) == size and box == box[0] * size:
                total += go(at + size)
        return total

    print(go(0) % 1000000007)


main()
