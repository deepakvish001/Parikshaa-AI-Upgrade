import sys


def main():
    data = sys.stdin.read().split()
    text, words = data[0], sorted(data[2:], key=len, reverse=True)
    at = 0
    while at < len(text):
        for word in words:
            if text.startswith(word, at):
                at += len(word)
                break
        else:
            print("no")
            return
    print("yes")


main()
