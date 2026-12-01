import sys

WAITING, PARKED, GONE = 1, 2, 3
got = [-1]          # got[x] = second car x got a space, -1 = never (index 0 unused)
state = [0]         # state[x] = WAITING, PARKED or GONE
line = []           # every car that ever waited, in order; line[head:] is the waiting line
out = []


def park(x, t):
    state[x] = PARKED
    got[x] = t


def main():
    data = sys.stdin.buffer.read().split()
    c, q = int(data[0]), int(data[1])
    free = c
    head = 0
    pos = 2
    for _ in range(q):
        if data[pos] == b"A":
            t = int(data[pos + 1])
            pos += 2
            got.append(-1)
            state.append(WAITING)
            x = len(got) - 1
            if free > 0:
                free -= 1
                park(x, t)                                                     # viz: park
            else:
                line.append(x)                                                 # viz: wait
        else:
            x, t = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            if state[x] == WAITING:
                state[x] = GONE                                                # viz: giveup
                continue
            state[x] = GONE
            while head < len(line) and state[line[head]] == GONE:
                head += 1
            if head < len(line):
                y = line[head]
                head += 1
                park(y, t)                                                     # viz: handover
            else:
                free += 1                                                      # viz: free
    for x in range(1, len(got)):
        out.append(str(got[x]))
    sys.stdout.write("\n".join(out) + "\n")


main()
