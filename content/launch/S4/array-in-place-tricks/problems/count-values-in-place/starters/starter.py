import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[i] = the ward of trip i + 1, in 1..n
    # TODO: count the trips of every ward 1..n and print the n counts on 1 line
    sys.stdout.write("\n")


main()
