import sys


def add_bonus(marks):
    # Give 5 extra marks to every mark below 40, in the caller's list itself.
    # Return how many marks changed.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    changed = add_bonus(marks)
    sys.stdout.write(" ".join(map(str, marks)) + "\n" + str(changed) + "\n")


main()
