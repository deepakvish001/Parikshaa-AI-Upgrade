import sys


def main():
    data = sys.stdin.read().split()
    words = data[1:]
    first = words[0]
    for size in range(len(first), 0, -1):
        piece = first[:size]
        if all(w.startswith(piece) for w in words):
            print(piece)
            return
    print("NONE")


main()
