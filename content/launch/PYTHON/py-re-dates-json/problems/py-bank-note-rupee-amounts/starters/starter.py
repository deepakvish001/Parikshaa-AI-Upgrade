import re
import sys

def read_note(note):
    # TODO: return (count, total, first_index)
    return 0, 0, -1


def main():
    data = sys.stdin.read().split("\n")
    for i in range(int(data[0])):
        print(*read_note(data[1 + i]))


main()
