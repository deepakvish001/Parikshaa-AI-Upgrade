import sys


def main():
    words = sys.stdin.read().split()
    for word in words[1:1 + int(words[0])]:
        print(len(word))


main()
