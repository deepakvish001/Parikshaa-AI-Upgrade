import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # the chant: n lowercase letters
    # TODO: find the longest mirror piece (the leftmost one on a tie)
    best = ""
    sys.stdout.write(f"{len(best)}\n{best}\n")


main()
