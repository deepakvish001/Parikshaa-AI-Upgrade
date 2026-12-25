import sys


def main():
    data = sys.stdin.read().split()
    text, words = data[0], data[2:]

    def rest(at):
        if at == len(text):
            return True
        for word in words:
            if text.startswith(word, at) and rest(at + len(word)):
                return True
        return False

    print("yes" if rest(0) else "no")


main()
