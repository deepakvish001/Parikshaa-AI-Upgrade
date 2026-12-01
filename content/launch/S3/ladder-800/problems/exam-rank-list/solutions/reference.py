import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        recs = []
        for i in range(n):
            r, x, y = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            # Sorting these tuples ascending means: larger total first, then larger weaker
            # paper first, then smaller roll number first. Every rule is in the key.
            recs.append((-(x + y), -min(x, y), r))                            # viz: read
        recs.sort()
        out.append(" ".join(str(rec[2]) for rec in recs))                      # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
