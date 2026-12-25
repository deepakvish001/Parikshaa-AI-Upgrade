import sys


def could_be_typed(word, typed):
    i = 0
    for j in range(len(typed)):
        if i < len(word) and typed[j] == word[i]:
            i += 1  # viz: take
        elif j == 0 or typed[j] != typed[j - 1]:
            return False
    return i == len(word)


def main():
    data = sys.stdin.read().split()
    print("YES" if could_be_typed(data[0], data[1]) else "NO")


main()
