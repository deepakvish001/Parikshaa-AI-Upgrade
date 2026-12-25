import sys

def shelf_report(shelf, *pages):
    return (shelf, len(pages), sum(pages), pages[-1] if pages else 0)


def combined(*shelves):
    everything = []
    for one in shelves:
        everything.extend(one)
    return shelf_report("ALL", *everything)


def main():
    t = sys.stdin.read().split()
    p = 1
    shelves = []
    for _ in range(int(t[0])):
        name, k = t[p], int(t[p + 1])
        p += 2
        pages = [int(x) for x in t[p:p + k]]
        p += k
        shelves.append(pages)
        print(*shelf_report(name, *pages))
    keep = [list(s) for s in shelves]
    print(*combined(*shelves))
    if keep != shelves:
        print("a shelf was changed")


main()
