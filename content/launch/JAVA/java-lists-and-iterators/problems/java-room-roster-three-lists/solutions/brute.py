import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    beds = data[1].split()
    notice = tuple(beds)
    draft = beds[:]
    lines = []
    for row in data[2:2 + q]:
        p = row.split()
        k = p[0]
        if k == "W" or k == "B":
            beds[int(p[1]) - 1] = p[2]
            if k == "B":
                lines.append("ok")
        elif k == "D":
            draft[int(p[1]) - 1] = p[2]
            lines.append("ok")
        elif k == "Z":
            draft.append(p[1])
            lines.append("ok")
        elif k == "S":
            for who in (beds, beds, notice, draft):
                lines.append(" ".join(who))
        else:
            lines.append("refused")
    print("\n".join(lines))


main()
