import sys


def main():
    log = sys.stdin.read().split()[0]
    best, most, box = 0, -1, 0
    for i, c in enumerate(log):
        if c != "(":
            continue
        box += 1
        level, inside, j = 1, 0, i + 1
        while level:
            if log[j] == "(":
                if level == 1:
                    inside += 1
                level += 1
            else:
                level -= 1
            j += 1
        if inside > most:
            best, most = box, inside
    print(best, most)


main()
