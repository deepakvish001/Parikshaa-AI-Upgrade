import sys


def add_bonus(marks):
    # Wrong: changes the mark first and checks "below 40" again afterwards.
    # A mark from 35 to 39 jumps to 40 or more, so it is changed but not counted.
    changed = 0
    for i in range(len(marks)):
        if marks[i] < 40:
            marks[i] += 5
        if marks[i] < 40:
            changed += 1
    return changed


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    changed = add_bonus(marks)
    sys.stdout.write(" ".join(map(str, marks)) + "\n" + str(changed) + "\n")


main()
