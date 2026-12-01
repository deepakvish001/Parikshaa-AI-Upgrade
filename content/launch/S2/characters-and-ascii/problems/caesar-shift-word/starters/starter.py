import sys


def shift_word(s, k):
    # Return the word s with every letter moved k places forward ('z' goes round to 'a').
    # TODO: your code here
    return s


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    k = int(data[1])
    sys.stdout.write(shift_word(s, k) + "\n")


main()
