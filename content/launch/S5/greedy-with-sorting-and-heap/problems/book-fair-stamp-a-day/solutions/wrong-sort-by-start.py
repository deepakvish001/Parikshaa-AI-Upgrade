import sys


def most_stamps(starts, ends):
    # Wrong: visit the stalls in order of opening day (then closing day), each on the
    # first free day it is open. A stall that opens early but stays open long grabs
    # a day that a short stall needed.
    order = sorted(range(len(starts)), key=lambda i: (starts[i], ends[i]))
    day = 0
    stamps = 0
    for i in order:
        d = max(day, starts[i])
        if d <= ends[i]:
            stamps += 1
            day = d + 1
    return stamps


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        starts = [int(x) for x in data[pos:pos + 2 * n:2]]
        ends = [int(x) for x in data[pos + 1:pos + 2 * n:2]]
        pos += 2 * n
        out.append(str(most_stamps(starts, ends)))
    sys.stdout.write("\n".join(out) + "\n")


main()
