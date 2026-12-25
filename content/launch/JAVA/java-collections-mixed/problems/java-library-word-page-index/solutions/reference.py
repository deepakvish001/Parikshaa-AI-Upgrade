import sys
from bisect import bisect_left, insort


def main():
    lines = sys.stdin.read().split("\n")
    pages, ids, words, out = {}, {}, [], []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        op = p[0]
        if op == "add":
            key = int(p[1])
            if key in pages:
                out.append("no")
                continue
            pages[key] = set(p[3:])
            for w in pages[key]:
                if w not in ids:
                    ids[w] = []
                    insort(words, w)
                insort(ids[w], key)
            out.append("yes")
        elif op == "remove":
            key = int(p[1])
            if key not in pages:
                out.append("no")
                continue
            for w in pages.pop(key):
                del ids[w][bisect_left(ids[w], key)]
                if not ids[w]:
                    del ids[w]
                    del words[bisect_left(words, w)]
            out.append("yes")
        elif op == "find":
            have = ids.get(p[1], [])
            out.append(" ".join(map(str, [len(have)] + have[:3])))
        elif op == "prefix":
            at = bisect_left(words, p[1])
            found = [f"{w}:{len(ids[w])}" for w in words[at:at + 3] if w.startswith(p[1])]
            out.append(" ".join(found) or "-")
        else:
            common = set(ids.get(p[1], [])) & set(ids.get(p[2], []))
            out.append(f"{len(common)} {min(common)}" if common else "0")
    print("\n".join(out))


main()
