import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    codes = data[2:]
    letters = "abcdefghijklmnopqrstuvwxyz"[:k]
    level = [""]
    while level:
        following = []
        for stem in level:
            for letter in letters:
                word = stem + letter
                if any(word.startswith(code) for code in codes):
                    continue
                if any(code.startswith(word) for code in codes):
                    following.append(word)
                    continue
                print(word)
                return
        level = following
    print("-")


main()
