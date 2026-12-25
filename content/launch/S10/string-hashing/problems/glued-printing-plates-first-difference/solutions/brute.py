import sys


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    at, texts = 2, [""]
    for _ in range(m):
        if data[at] == "C":
            texts.append(data[at + 1])
            at += 2
        else:
            texts.append(texts[int(data[at + 1])] + texts[int(data[at + 2])])
            at += 3
    for _ in range(q):
        a, b = texts[int(data[at])], texts[int(data[at + 1])]
        at += 2
        if a == b:
            print(0)
            continue
        i = 0
        while i < min(len(a), len(b)) and a[i] == b[i]:
            i += 1
        print(i + 1)


main()
