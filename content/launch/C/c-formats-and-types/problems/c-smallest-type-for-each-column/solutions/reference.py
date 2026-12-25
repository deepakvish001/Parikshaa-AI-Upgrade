import sys


def main():
    words = sys.stdin.read().split()
    limits = [("u8", 0, 255, 1), ("i8", -128, 127, 1), ("u16", 0, 65535, 2), ("i16", -32768, 32767, 2),
              ("u32", 0, 4294967295, 4), ("i32", -2147483648, 2147483647, 4), ("i64", -(1 << 63), (1 << 63) - 1, 8)]
    at = 1
    total = 0
    for _ in range(int(words[0])):
        k = int(words[at])
        col = list(map(int, words[at + 1:at + 1 + k]))
        at += k + 1
        small, big = min(col), max(col)
        for name, low, high, size in limits:
            if low <= small and big <= high:
                print(name, k * size)
                total += k * size
                break
    print(total)


main()
