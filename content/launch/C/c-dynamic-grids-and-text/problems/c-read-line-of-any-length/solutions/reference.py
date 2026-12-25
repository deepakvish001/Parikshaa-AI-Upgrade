import sys


def main():
    lines = sys.stdin.read().split("\n")
    seen = []
    for s in lines:
        if s == ".":
            break
        seen.append(s)
    before = None
    for s in seen:
        first = s[0] if s else "-"
        last = s[-1] if s else "-"
        print(len(s), first, last, "same" if s == before else "new")
        before = s
    print(len(seen))
    if seen:
        print(max(seen, key=len) or "-")


main()
