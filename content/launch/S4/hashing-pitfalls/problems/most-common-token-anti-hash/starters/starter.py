import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best, best_c = 0, 0
    # TODO: find the most read tag (the smallest one on a tie) and its count
    sys.stdout.write(f"{best} {best_c}\n")


main()
