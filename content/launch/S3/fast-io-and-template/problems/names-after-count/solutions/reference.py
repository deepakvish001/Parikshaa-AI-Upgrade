import sys

out = []


def main():
    # Split the whole input into lines. Line 0 is n; lines 1..n are the full names, spaces and all.
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    # groups: surname -> the full names with that surname, in input order.
    groups = {}
    for i in range(1, n + 1):
        name = lines[i]
        surname = name.split(" ")[-1]
        groups.setdefault(surname, []).append(name)                            # viz: add
    for surname in sorted(groups):
        out.append(f"{surname} {len(groups[surname])}")                        # viz: head
        out.extend(groups[surname])
    sys.stdout.write("\n".join(out) + "\n")


main()
