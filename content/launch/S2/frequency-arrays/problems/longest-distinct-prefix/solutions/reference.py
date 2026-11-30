import sys


def longest_distinct_prefix(a):
    # One box per song code from 0 to the largest code: top + 1 boxes. seen[x] = 1 once x was played.
    top = 0
    for x in a:
        if x > top:
            top = x
    seen = [0] * (top + 1)
    for i in range(len(a)):
        x = a[i]
        if seen[x] == 1:
            # a[i] was played before, so songs 0 .. i - 1 are the longest prefix: i songs.
            return i  # viz: stop
        seen[x] = 1  # viz: mark
    return len(a)  # no song repeats: the whole list


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(longest_distinct_prefix(a)) + "\n")


main()
