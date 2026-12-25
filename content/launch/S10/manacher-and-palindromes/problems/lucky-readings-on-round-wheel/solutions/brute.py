import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    total = 0
    for start in range(n):
        word = ""
        for k in range(n):
            word += s[(start + k) % n]
            if word == word[::-1]:
                total += 1
    print(total)


main()
