import sys


def copied_letters(keys):
    length = 0
    total = 0
    draft = []
    for key in keys:
        if key == "!":
            draft.clear()
        elif key != "<":
            draft.append(key)
        elif draft:
            draft.pop()
        total += len("".join(draft))
    return total


def main():
    keys = sys.stdin.read().strip()
    print(copied_letters(keys))


main()
