import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    head, tail = {}, {}
    for i, word in enumerate(data[2:2 + n]):
        for k in range(1, len(word) + 1):
            head[word[:k]] = i
            tail[word[-k:]] = i
    rest = data[2 + n:]
    for i in range(q):
        a = head.get(rest[2 * i], -1)
        b = tail.get(rest[2 * i + 1], -1)
        print(min(a, b))


main()
