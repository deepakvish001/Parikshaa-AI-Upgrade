class Site:
    def __init__(self, opening):
        # TODO: what the site must remember
        pass

    def put(self, no, roll, text, start):
        pass

    def promise(self, last, until):
        pass

    def ask(self, now, roll):
        return "origin"


# ---- The program around your class: the office and the way to the sites. ----
def main():
    q = int(input())
    count, opening = [int(x) for x in input().split()]
    sites = [Site(opening) for _ in range(count)]
    written = []
    for _ in range(q - 1):
        kind, *rest = input().split()
        if kind == "write":
            written.append((int(rest[0]), rest[1], int(rest[2])))
        elif kind == "bring":
            site, no = int(rest[0]), int(rest[1])
            roll, text, start = written[no - 1]
            sites[site - 1].put(no, roll, text, start)
        elif kind == "promise":
            sites[int(rest[0]) - 1].promise(int(rest[1]), int(rest[2]))
        else:
            print(sites[int(rest[1]) - 1].ask(int(rest[0]), int(rest[2])))


main()
