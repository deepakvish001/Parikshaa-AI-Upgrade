import sys


def main():
    data = sys.stdin.buffer.read().split()
    name = data[0].decode()
    have = [int(x) for x in data[1:27]]   # have[c]: pieces of letter c ('a' + c)
    w = int(data[27])                     # blank pieces
    ans = 0
    # TODO: the most boards that each show the whole name
    sys.stdout.write(f"{ans}\n")


main()
