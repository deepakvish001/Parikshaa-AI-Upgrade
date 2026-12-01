import sys

sys.setrecursionlimit(10000)


def place(part, pos, s, cur, found):
    # part: how many numbers are placed already; pos: where the next number starts.
    if part == 4:
        # Base case: four numbers; a code only if every digit is used.
        if pos == len(s):
            found.append(".".join(cur))  # viz: found
        return
    left = 4 - part
    rest = len(s) - pos
    # Prune: every number left needs 1 to 3 digits.
    if rest < left or rest > 3 * left:
        return  # viz: prune
    for size in range(1, 4):
        if pos + size > len(s):
            break
        piece = s[pos:pos + size]
        # No leading zeros: after a 0, a longer piece also starts with 0.
        if size > 1 and piece[0] == "0":
            break
        # At most 255: a longer piece is even bigger.
        if int(piece) > 255:
            break
        cur.append(piece)
        place(part + 1, pos + size, s, cur, found)
        cur.pop()


def find_codes(s):
    found = []
    place(0, 0, s, [], found)
    return found


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        found = find_codes(data[1 + q])
        out.extend(found)
        out.append(str(len(found)))
    sys.stdout.write("\n".join(out) + "\n")


main()
