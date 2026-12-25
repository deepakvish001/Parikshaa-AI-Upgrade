import sys


def main():
    lines = sys.stdin.read().split("\n")
    tags = []
    out = []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        if p[0] == "make":
            tags.append((p[1], tuple(p[3:3 + int(p[2])])))
            out.append(str(len(tags)))
        elif p[0] == "fix":
            owner, codes = tags[int(p[1]) - 1]
            new = list(codes)
            new[int(p[2])] = p[3]
            tags.append((owner, tuple(new)))
            out.append(str(len(tags)))
        else:
            owner, codes = tags[int(p[1]) - 1]
            out.append(" ".join((owner,) + codes))
    print("\n".join(out))


main()
