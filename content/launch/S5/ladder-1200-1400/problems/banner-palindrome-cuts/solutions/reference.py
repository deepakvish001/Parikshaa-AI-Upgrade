import sys


def is_mirror(s, lo, hi):
    # True if s[lo..hi] reads the same from both ends.
    while lo < hi:
        if s[lo] != s[hi]:
            return False
        lo += 1
        hi -= 1
    return True


def place(s, start, pieces, ways):
    # pieces holds the pieces cut so far; they cover s[0..start-1].
    if start == len(s):
        ways.append(" ".join(pieces))  # viz: done
        return
    # Try the next piece s[start..end], the shortest first, so the ways come out in the asked order.
    for end in range(start, len(s)):
        if is_mirror(s, start, end):
            pieces.append(s[start:end + 1])  # viz: take
            place(s, end + 1, pieces, ways)
            pieces.pop()  # undo: the next piece length starts from the same state


def cut_ways(s):
    ways = []
    place(s, 0, [], ways)
    return ways


def main():
    s = sys.stdin.read().split()[0]
    ways = cut_ways(s)
    sys.stdout.write(str(len(ways)) + "\n" + "\n".join(ways) + "\n")


main()
