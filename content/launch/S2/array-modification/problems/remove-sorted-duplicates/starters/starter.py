import sys


def remove_duplicates(a):
    # a is in non-decreasing order. Keep one copy of each value at the front of a, in order,
    # and return how many you kept. main prints that count and the first values of a.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    m = remove_duplicates(a)
    sys.stdout.write(str(m) + "\n" + " ".join(map(str, a[:m])) + "\n")


main()
