import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    scored = []
    for k in range(1, q + 1):
        w = lines[k].split()
        kind = w[0]
        if kind == "bat":
            scored.append((w[1], int(w[2])))
        elif kind == "bowl":
            scored.append((w[1], 25 * int(w[2])))
        elif kind == "guest" or kind == "new":
            scored.append((w[1], int(w[2])))
        elif kind == "tally":
            if scored:
                top = max(value for _, value in scored)
                first = [name for name, value in scored if value == top][0]
                print(len(scored), sum(value for _, value in scored), first)
            else:
                print(0, 0, "-")


main()
