import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # a[r] is the note in room r (1-based; a[0] is unused). Every note is in 1..n, so it is
    # positive, and its sign is free to use as the "visited" mark.
    a = [0] + [int(x) for x in data[1:1 + n]]
    r = 1
    count = 0
    while a[r] > 0:  # a positive note: room r is new
        cur = r
        a[cur] = -a[cur]  # mark room cur as visited
        count += 1
        r = abs(a[cur])  # viz: walk
        # the note is negative now, so read it with abs
    found = r  # viz: stop
    sys.stdout.write(f"{count} {found}\n")


main()
