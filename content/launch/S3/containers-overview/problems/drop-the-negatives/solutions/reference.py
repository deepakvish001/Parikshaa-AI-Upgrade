import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    kept = []
    removed = 0
    # Build a new list instead of deleting from the old one while walking it.
    for x in a:
        if x >= 0:
            kept.append(x)                                        # viz: keep
        else:
            removed += 1                                          # viz: drop
    out.append(" ".join(map(str, kept)) if kept else "NONE")
    out.append(str(removed))                                      # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
