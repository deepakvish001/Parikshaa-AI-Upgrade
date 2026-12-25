import sys


def main():
    data = sys.stdin.read().split("\n")
    wait, longest, q = map(int, data[0].split())
    beds = {}
    out = []
    rings = 0

    def advance(limit):
        nonlocal rings
        ready = []
        for bed, (count, first, last) in beds.items():
            due = min(last + wait, first + longest)
            if limit is None or due <= limit:
                ready.append((due, bed, count))
        for due, bed, count in sorted(ready):
            del beds[bed]
            rings += 1
            out.append(f"{due} {bed} {count}")

    for line in data[1:q + 1]:
        p = line.split()
        t = int(p[0])
        advance(t)
        if p[1] == "n":
            out.append(str(len(beds)))
        elif p[1] == "c":
            beds.pop(int(p[2]), None)
        else:
            bed = int(p[2])
            count, first, _ = beds.get(bed, (0, t, t))
            beds[bed] = (count + 1, first, t)
    advance(None)
    out.append(f"end {rings}")
    print("\n".join(out))


main()
