import sys

out = []


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    # Python has no sorted set. A set keeps each name once; show sorts it. Sorting costs
    # O(k log k) for k names, and show prints those k names anyway.
    roster = set()
    pos = 1
    for k in range(q):
        op = data[pos]
        pos += 1
        if op == "show":
            names = sorted(roster)
            out.append(" ".join(names) if names else "EMPTY")     # viz: show
            continue
        name = data[pos]
        pos += 1
        if op == "add":
            roster.add(name)                                      # viz: add
        else:
            # discard() does nothing for a missing name; remove() would raise KeyError.
            roster.discard(name)                                  # viz: drop
    sys.stdout.write("\n".join(out) + "\n")


main()
