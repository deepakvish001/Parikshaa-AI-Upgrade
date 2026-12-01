import sys


def bookend_stretches(h):
    # A stretch l..r is bookended when h[l] = h[r] = max(h[l..r]). Walk r from left to right with a stack
    # of (height, count): heights strictly falling from bottom to top, count = how many masts of that
    # height can still be a left end (no taller mast after them so far).
    st_h = []
    st_c = []
    total = 0
    for x in h:
        while st_h and st_h[-1] < x:
            st_h.pop()
            st_c.pop()
        if st_h and st_h[-1] == x:
            st_c[-1] += 1
        else:
            st_h.append(x)
            st_c.append(1)
        total += st_c[-1]  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    print(bookend_stretches([int(v) for v in data[1:1 + n]]))


main()
