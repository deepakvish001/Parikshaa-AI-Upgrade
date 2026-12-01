import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n = int(data[pos])
        s = list(data[pos + 1].decode())
        pos += 2
        # diff = tickets sold by A minus tickets sold by B. A tie (diff = 0) keeps the old leader.
        diff = 0
        leader = "-"
        changes = 0
        for i in range(n):
            diff += 1 if s[i] == "A" else -1
            if diff == 0:
                continue
            ahead = "A" if diff > 0 else "B"
            if leader != "-" and ahead != leader:
                changes += 1
            leader = ahead                                                     # viz: lead
        out.append(str(changes))                                               # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
