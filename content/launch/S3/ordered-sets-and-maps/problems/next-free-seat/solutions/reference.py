import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # Python has no TreeSet. Seats are only ever taken, never freed, so a "jump" array works:
    # jump[x] = x while seat x is free; once x is taken, jump[x] points further right.
    # Following the jumps from s reaches the smallest free seat >= s; seat n + 1 means NONE.
    # Path compression keeps every chain short.
    jump = list(range(n + 2))
    for j in range(q):
        want = int(data[2 + j])
        seat = want
        while jump[seat] != seat:
            seat = jump[seat]
        x = want
        while jump[x] != seat:
            jump[x], x = seat, jump[x]
        if seat > n:
            out.append("NONE")                                    # viz: none
        else:
            jump[seat] = seat + 1
            out.append(str(seat))                                 # viz: give
    sys.stdout.write("\n".join(out) + "\n")


main()
