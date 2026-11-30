import sys


def add_bonus(marks):
    # marks is the caller's list. Decide with the OLD mark, then change it and count it.
    changed = 0
    for i in range(len(marks)):
        if marks[i] < 40:
            marks[i] += 5
            changed += 1  # viz: bonus
    return changed


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    changed = add_bonus(marks)
    sys.stdout.write(" ".join(map(str, marks)) + "\n" + str(changed) + "\n")


main()
