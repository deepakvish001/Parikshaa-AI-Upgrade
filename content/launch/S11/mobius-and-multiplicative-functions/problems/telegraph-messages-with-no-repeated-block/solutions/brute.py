import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, T = data[0], data[1]
    lengths = data[2:2 + k]
    total = 0

    def extend(word, spent):
        nonlocal total
        if spent == T:
            size = len(word)
            for block in range(1, size):
                if size % block == 0 and word[:block] * (size // block) == word:
                    return
            total += 1
            return
        for key, length in enumerate(lengths):
            if spent + length <= T:
                extend(word + [key], spent + length)

    extend([], 0)
    print(total % 1000000007)


main()
