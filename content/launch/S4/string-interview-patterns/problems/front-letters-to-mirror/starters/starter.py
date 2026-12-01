import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # the boat name: n lowercase letters
    # TODO: find the fewest letters to add in front, and the new name
    k, name = 0, ""
    sys.stdout.write(f"{k}\n{name}\n")


main()
