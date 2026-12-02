import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # TODO: print "YES k" with the smallest position k that works, or "NO"
    sys.stdout.write("NO\n")


main()
