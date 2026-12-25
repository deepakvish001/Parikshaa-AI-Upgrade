import sys


def take(line, at):
    n = int(line[at])
    return [int(x) for x in line[at + 1:at + 1 + n]], at + 1 + n


def main():
    lines = sys.stdin.read().split("\n")
    s, q = map(int, lines[0].split())
    used = [0] * s
    out = []
    for row in lines[1:q + 1]:
        w = row.split()
        if w[0] == "E":
            out.append("E thrown")
            continue
        first, at = take(w, 1)
        second, _ = take(w, at)
        if w[0] == "T":
            got = not set(first) & set(second)
            out.append("T " + str(got).lower())
            if got:
                for x in second:
                    used[x] += 1
        else:
            for x in first + second:
                used[x] += 1
            out.append("W ok" if w[0] == "W" else "I together")
    out.append(" ".join(map(str, used)))
    print("\n".join(out))


main()
