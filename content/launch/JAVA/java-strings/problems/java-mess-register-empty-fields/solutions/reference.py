import sys


def main():
    data = sys.stdin.read().split("\n")
    for i in range(int(data[0])):
        word = data[1 + i]
        boxes = word[1:].split(word[0])
        print(len(boxes), "".join("[" + b + "]" for b in boxes))


main()
