import sys


def main():
    data = sys.stdin.read().split()
    words = data[1:1 + int(data[0])]
    found = []
    for number, word in enumerate(words, 1):
        digits = ""
        for ch in word:
            if ch not in "0123456789":
                break
            digits += ch
        if digits:
            found.append(f"{number} {int(digits)}")
    print(len(found))
    for row in found:
        print(row)


main()
