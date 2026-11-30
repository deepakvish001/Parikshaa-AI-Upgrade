import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # A Python list is a stack: append puts a letter on the top, pop takes the top letter off.
    # The bottom of the stack is the first letter of the text, so printing reads it in order.
    text = []
    p = 1
    for i in range(q):
        cmd = data[p]
        p += 1
        if cmd == b"type":
            c = data[p].decode()
            p += 1
            text.append(c)                                         # viz: type
        elif cmd == b"undo":
            if text:
                gone = text.pop()                                  # viz: undo
            else:
                gone = ""                                          # viz: skip
        else:
            out.append("".join(text) if text else "EMPTY")         # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
