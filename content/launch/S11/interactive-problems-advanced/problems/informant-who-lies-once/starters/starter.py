import sys


GAME = []
LIMIT = 26


def keep(parts, m, yes):
    out = []
    for l, r, lies in parts:
        if l <= m:
            c = lies + (0 if yes else 1)
            if c <= 1:
                out.append((l, min(r, m), c))
        if r > m:
            c = lies + (1 if yes else 0)
            if c <= 1:
                out.append((max(l, m + 1), r, c))
    return out


def weight(parts, rem):
    return sum((r - l + 1) * (1 if c else rem) for l, r, c in parts)


def ask(m):
    n, x, lie, used, parts = GAME
    if used >= LIMIT:
        print("Too many questions")
        sys.exit(0)
    GAME[3] = used = used + 1
    if x:
        answer = (x <= m) != (used == lie)
    else:
        rem = max(LIMIT - used + 1, 1)
        a, b = keep(parts, m, True), keep(parts, m, False)
        wa, wb = weight(a, rem), weight(b, rem)
        answer = wa > wb or (wa == wb and lie == 1)
    GAME[4] = keep(parts, m, answer)
    return answer


def find_code(n):
    # TODO: your code here
    return 1


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, x, lie = (int(v) for v in data[1 + 3 * i:4 + 3 * i])
        GAME[:] = [n, x, lie, 0, [(1, n, 0)]]
        found = find_code(n)
        if x:
            print(found)
        else:
            left = GAME[4]
            only = len(left) == 1 and left[0][0] == left[0][1] == found
            print("sure" if only else "not sure")


main()
