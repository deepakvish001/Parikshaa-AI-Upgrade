import sys


def main():
    data = sys.stdin.read().split()
    n, commands = int(data[0]), data[1]
    at, forward = 1, True
    held = []
    for c in commands:
        if c == "T":
            forward = not forward
        elif c == "D":
            if at in held:
                held.remove(at)
            else:
                held.append(at)
        elif n > 1:
            if (forward and at == n) or (not forward and at == 1):
                forward = not forward
            at = at + 1 if forward else at - 1
    print(len(held), at)


main()
