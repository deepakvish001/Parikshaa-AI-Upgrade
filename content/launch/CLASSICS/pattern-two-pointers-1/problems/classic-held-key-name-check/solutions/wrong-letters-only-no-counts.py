import sys


def could_be_typed(word, typed):
    a = [c for k, c in enumerate(word) if k == 0 or c != word[k - 1]]
    b = [c for k, c in enumerate(typed) if k == 0 or c != typed[k - 1]]
    return a == b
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
