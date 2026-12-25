import sys


def days(first, gap, off, last, note):
    note("open")
    for day in range(first, last + 1, gap):
        if day % off:
            yield day
    note("close")


def main():
    data = sys.stdin.read().split()
    first, gap, off, last, q = map(int, data[:5])
    at = 5
    slots = {}
    out = []
    for _ in range(q):
        cmd, s = data[at], data[at + 1]
        at += 2
        if cmd == "make":
            slots[s] = days(first, gap, off, last, lambda word, s=s: out.append(f"{word} {s}"))
            out.append("made")
        elif cmd == "next":
            day = next(slots[s], None)
            out.append("done" if day is None else str(day))
        else:
            k = int(data[at])
            at += 1
            got = []
            for day in slots[s]:
                got.append(str(day))
                if len(got) == k:
                    break
            out.append(" ".join(got) or "none")
    print("\n".join(out))


main()
