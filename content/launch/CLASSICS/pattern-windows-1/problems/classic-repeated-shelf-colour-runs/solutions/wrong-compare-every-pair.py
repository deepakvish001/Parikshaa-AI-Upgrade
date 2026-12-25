import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2]
    last = n - k + 1
    found = []
    for i in range(last):
        piece = s[i:i + k]
        earlier = False
        for j in range(i):
            if s[j:j + k] == piece:
                earlier = True
                break
        if earlier:
            continue
        for j in range(i + 1, last):
            if s[j:j + k] == piece:
                found.append(piece)
                break
    print(len(found))
    for piece in found:
        print(piece)


main()
