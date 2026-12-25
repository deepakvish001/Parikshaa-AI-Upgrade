import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    text = [""]
    at = 1
    for v in range(q):
        if data[at] == "L":
            text.append(data[at + 1])
            at += 2
        else:
            text.append(text[int(data[at + 1])] + text[int(data[at + 2])])
            at += 3
    p = data[at]
    page = text[q]
    found = 0
    for i in range(len(page) - len(p) + 1):
        if page[i:i + len(p)] == p:
            found += 1
    print(found % 1000000007)


main()
