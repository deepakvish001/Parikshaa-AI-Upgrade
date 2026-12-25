import sys


def main():
    bits = bin(int(sys.stdin.read()))[2:]
    print(*[int(bits[:length], 2) for length in range(len(bits), 0, -1)])


main()
