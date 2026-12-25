import sys


def main():
    lines = sys.stdin.read().split("\n")
    d = int(lines[0])
    ever = set()
    out = []
    for day in range(d):
        lists = []
        for text in (lines[1 + 2 * day], lines[2 + 2 * day]):
            a = text.split()[1:]
            lists.append(dict.fromkeys(a[i] + "-" + a[i + 1] for i in range(0, len(a), 2)))
        morning, night = lists
        for group in ([b for b in morning if b in night], [b for b in morning if b not in night], [b for b in night if b not in morning]):
            out.append(" ".join(group) if group else "none")
        ever.update(morning)
        ever.update(night)
        out.append(str(len(ever)))
    print("\n".join(out))


main()
