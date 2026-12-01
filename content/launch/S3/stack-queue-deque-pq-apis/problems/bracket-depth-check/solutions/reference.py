import sys

out = []
PAIR = {")": "(", "]": "[", "}": "{"}


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    # A Python list is the stack: append pushes, pop removes the top, st[-1] reads it.
    # Every closer must match the bracket on top; an empty stack at a closer means NO.
    for k in range(1, t + 1):
        s = data[k].decode()
        st = []
        depth = 0
        ok = True
        for c in s:
            if c in "([{":
                st.append(c)                                                   # viz: open
                if len(st) > depth:
                    depth = len(st)
            elif st and st[-1] == PAIR[c]:
                st.pop()                                                       # viz: close
            else:
                ok = False                                                     # viz: bad
                break
        if ok and not st:
            out.append("YES " + str(depth))                                    # viz: yes
        else:
            out.append("NO")                                                   # viz: no
    sys.stdout.write("\n".join(out) + "\n")


main()
