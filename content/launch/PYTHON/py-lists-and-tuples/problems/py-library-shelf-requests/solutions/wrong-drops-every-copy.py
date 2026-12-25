import sys


def handle(shelf, cmd):
    kind = cmd[0]
    if kind == "ADD":
        shelf.append(cmd[1])
    elif kind == "PUT":
        shelf.insert(int(cmd[1]), cmd[2])
    elif kind == "TAKE":
        if shelf:
            shelf.pop()
    elif kind == "DROP":
        while cmd[1] in shelf:
            shelf.remove(cmd[1])
    else:
        shelf.extend(cmd[1:])


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0].split()[1])
    shelf = lines[1].split()
    for k in range(q):
        handle(shelf, lines[2 + k].split())
        print(len(shelf))
    print(" ".join(str(t) for t in shelf) if shelf else "empty")


main()
