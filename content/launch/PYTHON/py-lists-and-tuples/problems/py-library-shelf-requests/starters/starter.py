import sys


def handle(shelf, cmd):
    # TODO: your code here
    pass


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0].split()[1])
    shelf = lines[1].split()
    for k in range(q):
        handle(shelf, lines[2 + k].split())
        print(len(shelf))
    print(" ".join(str(t) for t in shelf) if shelf else "empty")


main()
