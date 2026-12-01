import sys

# beads is a stack: the string, first bead at the bottom, the newest bead on top.
# knots is a second stack: each save point is the length of the string when it was tied.
# cnt[c] is how many beads of colour c are on the string; distinct counts the colours with cnt > 0.
MAXC = 100000
beads = []
knots = []
cnt = [0] * (MAXC + 1)
distinct = 0


def add_bead(c):
    global distinct
    beads.append(c)
    cnt[c] += 1
    if cnt[c] == 1:
        distinct += 1  # a colour that was not on the string before
    n = len(beads)  # viz: add


def save_point():
    knots.append(len(beads))  # viz: save


def go_back():
    global distinct
    if not knots:
        return  # no save point: nothing happens
    mark = knots.pop()  # the newest knot is used up
    # Take beads off the end until the string is as long as it was at the knot.
    # Each bead is taken off at most once in the whole run, so all go_back calls together are O(q).
    while len(beads) > mark:
        c = beads.pop()
        cnt[c] -= 1
        if cnt[c] == 0:
            distinct -= 1  # the last bead of this colour is gone
    n = len(beads)  # viz: back


def colour_count():
    return distinct  # viz: ask


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        cmd = data[pos]
        pos += 1
        if cmd == b"+":
            add_bead(int(data[pos]))
            pos += 1
        elif cmd == b"S":
            save_point()
        elif cmd == b"B":
            go_back()
        else:
            out.append(str(colour_count()))
    sys.stdout.write("\n".join(out) + "\n")


main()
