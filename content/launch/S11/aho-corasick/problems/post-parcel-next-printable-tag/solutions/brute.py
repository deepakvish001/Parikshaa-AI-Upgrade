import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    tag, words = data[3], data[4:]
    for letters in itertools.product("abcdefghij"[:k], repeat=n):
        now = "".join(letters)
        if now > tag and not any(word in now for word in words):
            print(now)
            return
    print("NONE")


main()
