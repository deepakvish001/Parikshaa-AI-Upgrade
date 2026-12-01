import sys


def type_message(keys):
    # The message is a stack of characters: keys only ever change its end.
    msg = []
    for ch in keys:
        if ch == "<":
            if msg:
                msg.pop()  # backspace; on an empty message nothing happens
            n = len(msg)  # viz: back
        elif ch == "^":
            # Delete the last word: first the spaces at the end, then the letters back to a space.
            # One ^ can pop many characters, but each character is popped at most once,
            # so the whole message costs O(len(keys)).
            while msg and msg[-1] == "_":
                msg.pop()
            while msg and msg[-1] != "_":
                msg.pop()
            n = len(msg)  # viz: word
        else:
            msg.append(ch)  # a letter or a space
    text = "".join(msg)  # viz: done
    return text


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for i in range(t):
        text = type_message(data[1 + i])
        out.append(text if text else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
