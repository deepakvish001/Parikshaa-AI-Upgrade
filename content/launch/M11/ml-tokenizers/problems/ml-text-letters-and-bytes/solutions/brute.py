import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        sizes, ids = [], []
        for word in data[at + 1:at + 1 + n]:
            made = list(chr(int(word)).encode("utf-8"))
            sizes.append(len(made))
            ids.extend(made)
        at += 1 + n
        print(n, len(ids))
        print(*sizes)
        print(*ids)


main()
