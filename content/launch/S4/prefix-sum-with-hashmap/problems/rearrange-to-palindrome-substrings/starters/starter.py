import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # the n blocks, one lowercase letter each
    total = 0
    # TODO: count the stretches whose letters can be rearranged into a palindrome
    print(total)


main()
