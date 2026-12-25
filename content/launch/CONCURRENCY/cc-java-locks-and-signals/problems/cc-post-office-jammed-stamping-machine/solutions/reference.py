import sys


def main():
    data = sys.stdin.read().split("\n")
    limit, q = map(int, data[0].split())
    ticket = 1

    def stamp(w, holds, seen):
        nonlocal ticket
        if w > limit:
            seen.append(f"jam@{holds}")
            return False
        seen.append(f"{ticket}@{holds}")
        ticket += 1
        return True

    for i in range(q):
        p = data[1 + i].split()
        rival = None
        if "+" in p:
            rival = int(p[-1])
            p = p[:-2]
        seen = []
        if p[0] == "S":
            stamp(int(p[1]), 1, seen)
        else:
            for w in p[2:]:
                if not stamp(int(w), 2, seen):
                    break
        if rival is not None:
            stamp(rival, 1, seen)
        print(*seen)


main()
