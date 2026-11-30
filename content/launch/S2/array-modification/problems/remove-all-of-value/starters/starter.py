import sys


def remove_all(a, x):
    # Remove every x from the list a in place: move the kept values to the front, in order,
    # and return how many you kept. main prints that count and the first values of a.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    m = remove_all(a, x)
    sys.stdout.write(str(m) + "\n" + " ".join(map(str, a[:m])) + "\n")


main()
