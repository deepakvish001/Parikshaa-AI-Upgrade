import sys


def main():
    keys = sys.stdin.read().strip()
    draft = []
    total = 0
    for key in keys:
        if key == "!":
            draft = []
        elif key == "<":
            draft = draft[:-1]
        else:
            draft = draft + [key]
        copy = "".join(draft)
        total += len(copy)
    print(total)


main()
