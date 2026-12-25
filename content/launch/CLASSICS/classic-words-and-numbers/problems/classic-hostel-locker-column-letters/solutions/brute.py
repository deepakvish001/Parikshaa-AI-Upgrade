import sys


def main():
    data = sys.stdin.read().split()
    for token in data[1:]:
        if token.isdigit():
            rest = int(token)
            size = 1
            while rest > 26 ** size:
                rest -= 26 ** size
                size += 1
            offset = rest - 1
            letters = [chr(65 + offset // 26 ** p % 26) for p in range(size - 1, -1, -1)]
            print("".join(letters))
        else:
            shorter = sum(26 ** k for k in range(1, len(token)))
            offset = 0
            for ch in token:
                offset = offset * 26 + ord(ch) - 65
            print(shorter + offset + 1)


main()
