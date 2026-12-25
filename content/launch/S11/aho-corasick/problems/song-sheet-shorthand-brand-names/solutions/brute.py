import sys


def main():
    data = sys.stdin.read().split("\n")
    s, m = map(int, data[0].split())
    text = [""]
    for i in range(1, s + 1):
        x, y = data[i].split()
        text.append(y if x == "0" else text[int(x)] + text[int(y)])
    total = 0
    for word in data[s + 1:s + 1 + m]:
        at = text[s].find(word)
        while at >= 0:
            total += 1
            at = text[s].find(word, at + 1)
    print(total % 1000000007)


main()
