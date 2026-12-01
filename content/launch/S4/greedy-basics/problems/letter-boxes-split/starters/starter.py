import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    # TODO: find the box sizes, from left to right
    sizes = []
    sys.stdout.write(str(len(sizes)) + "\n" + " ".join(map(str, sizes)) + "\n")


main()
