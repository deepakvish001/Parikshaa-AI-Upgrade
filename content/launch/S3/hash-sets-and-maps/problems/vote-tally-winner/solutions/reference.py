import sys

out = []


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    count = {}
    for i in range(1, n + 1):
        name = data[i]
        count[name] = count.get(name, 0) + 1                      # viz: vote
    # The winner is decided by the rule (more votes, then smaller name), never by the order
    # the map happens to list its keys in. So any walk over the map gives the same winner.
    best, best_c = None, 0
    for name, c in count.items():
        if c > best_c or (c == best_c and name < best):
            best, best_c = name, c                                # viz: lead
    out.append(f"{best} {best_c}")
    sys.stdout.write("\n".join(out) + "\n")


main()
