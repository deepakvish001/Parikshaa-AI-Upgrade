import sys


def main():
    data = sys.stdin.read().split()
    for text in data[1:]:
        x = int(text)
        while list(str(x)) != sorted(str(x)):
            x -= 1
        print(x)


main()
