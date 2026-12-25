import sys


def main():
    data = sys.stdin.read().split()
    h, page = int(data[1]), data[2]
    at = 3
    texts = []
    for number in range(1, h + 1):
        t = int(data[at])
        at += 1
        text = ""
        for _ in range(t):
            text += page[int(data[at]) - 1:int(data[at + 1])]
            at += 2
        texts.append((text, number))
    print(*[number for _, number in sorted(texts)])


main()
