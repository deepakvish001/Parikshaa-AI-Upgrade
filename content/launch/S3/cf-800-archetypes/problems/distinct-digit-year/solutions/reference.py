import sys

out = []


def distinct(v):
    s = str(v)
    return len(set(s)) == len(s)  # no digit appears twice


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(1, t + 1):
        y = int(data[k])
        p = y - 1
        while p >= 1 and not distinct(p):  # stops at 1 at the latest: 1 is distinct
            p -= 1
        before = p if p >= 1 else -1                                           # viz: before
        q = y + 1
        while not distinct(q):  # stops at 9012 at the latest, since y <= 9000
            q += 1
        out.append(f"{before} {q}")                                            # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
