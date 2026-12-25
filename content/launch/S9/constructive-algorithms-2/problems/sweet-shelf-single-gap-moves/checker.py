import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    n = data[0]
    shelf = [0] + data[1:]
    want = int(open(sys.argv[2]).read().split()[0])
    try:
        out = list(map(int, open(sys.argv[3]).read().split()))
    except ValueError:
        fail("output has a token that is not a number")
    if not out or len(out) != out[0] + 1:
        fail("the count does not match the number of moves")
    if out[0] > want:
        fail("more moves than needed")
    gap = shelf.index(0, 1)
    for place in out[1:]:
        if not 1 <= place <= n or place == gap:
            fail("a move from a bad or empty place")
        shelf[gap] = shelf[place]
        shelf[place] = 0
        gap = place
    if shelf != [0] + list(range(1, n)) + [0]:
        fail("the shelf is not tidy at the end")
    if out[0] < want:
        fail("fewer moves than the reference: the reference is wrong")


main()
