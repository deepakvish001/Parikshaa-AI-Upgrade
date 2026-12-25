import sys
from collections import deque


def main():
    data = iter(sys.stdin.read().split())
    h, q = int(next(data)), int(next(data))
    note = []
    past = deque(maxlen=h)
    future = []
    out = []
    for _ in range(q):
        cmd = next(data)
        if cmd == "A":
            letter = next(data)
            note.append(letter)
            past.append(("add", letter))
            future.clear()
        elif cmd == "D":
            if note:
                past.append(("cut", note.pop()))
                future.clear()
        elif cmd == "U":
            if past:
                what, letter = past.pop()
                if what == "add":
                    note.pop()
                else:
                    note.append(letter)
                future.append((what, letter))
        elif cmd == "R":
            if future:
                what, letter = future.pop()
                if what == "add":
                    note.append(letter)
                else:
                    note.pop()
                past.append((what, letter))
        else:
            out.append(f"{len(note)} {note[-1] if note else '-'}")
    out.append("".join(note) or "-")
    print("\n".join(out))


main()
