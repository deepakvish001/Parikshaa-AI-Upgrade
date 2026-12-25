import sys


def main():
    level = depth = value = 0
    for t in sys.stdin.read().split():
        if t == "[":
            level += 1
            if level > depth:
                depth = level
        elif t == "]":
            level -= 1
        elif level % 2:
            value += int(t)
        else:
            value -= int(t)
    print(value, depth)


main()
