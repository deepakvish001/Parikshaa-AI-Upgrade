import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    days = [int(x) for x in data[2:2 + n]]   # present days, as written
    ans = 0
    # TODO: the longest run of consecutive present days with at most k certificates
    sys.stdout.write(f"{ans}\n")


main()
