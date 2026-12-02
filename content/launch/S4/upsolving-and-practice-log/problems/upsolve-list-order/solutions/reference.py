import sys

LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def solve(n, d, s):
    pick = []  # the upsolve list, as letters
    # hard = the largest difficulty among the solved problems; -1 when nothing was solved.
    hard = -1
    for i in range(n):
        if s[i] == "1" and d[i] > hard:
            hard = d[i]  # viz: hard
    # The unsolved problems in (difficulty, letter) order; i is the letter's position.
    rest = sorted((d[i], i) for i in range(n) if s[i] == "0")
    above = 0
    for di, i in rest:
        if di <= hard:  # not harder than something you solved: you should have had it
            pick.append(LETTERS[i])  # viz: missed
        elif above < 2:  # the next 2 above your best
            pick.append(LETTERS[i])
            above += 1  # viz: next
    if not pick:
        return "none"
    return " ".join(pick)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        d = [int(x) for x in data[pos + 1:pos + 1 + n]]
        s = data[pos + 1 + n]
        pos += n + 2
        out.append(solve(n, d, s))
    sys.stdout.write("\n".join(out) + "\n")


main()
