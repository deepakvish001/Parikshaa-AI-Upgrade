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
        changes = 0
        # Flag 0 has no left neighbour, so the walk starts at flag 1.
        for i in range(1, n):
            if s[i] == s[i - 1]:
                s[i] = "*"          # "*" = a colour unlike both neighbours (26 colours, so one exists)
                changes += 1                                                   # viz: repaint
        out.append(str(changes))                                               # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
