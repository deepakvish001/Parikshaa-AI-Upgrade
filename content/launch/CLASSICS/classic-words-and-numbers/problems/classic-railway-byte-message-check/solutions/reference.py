import sys


def count_characters(msg):
    # msg is a list of bytes (0..255). Return the number of characters, or -1.
    need = 0
    chars = 0
    for i, b in enumerate(msg):
        if need > 0:
            if b >> 6 != 2:
                return -1
            need -= 1  # viz: follow
        else:
            if b >> 7 == 0:
                need = 0
            elif b >> 5 == 6:
                need = 1
            elif b >> 4 == 14:
                need = 2
            elif b >> 3 == 30:
                need = 3
            else:
                return -1
            chars += 1  # viz: start
    return chars if need == 0 else -1


def main():
    data = sys.stdin.read().split()
    print(count_characters([int(x) for x in data[1:]]))


main()
