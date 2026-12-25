import sys


def main():
    data = sys.stdin.read().split()
    shelf = []
    for i in range(int(data[0])):
        op, x = data[1 + 2 * i], int(data[2 + 2 * i])
        if op == "A":
            shelf.append(x)
        else:
            gone = 0
            for j in range(len(shelf) - 1, -1, -1):
                if shelf[j] < x:
                    del shelf[j]
                    gone += 1
            print(gone)
    print(" ".join(map(str, shelf)) if shelf else "empty")


main()
