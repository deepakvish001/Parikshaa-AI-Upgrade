import sys


def main():
    lines = sys.stdin.read().split("\n")
    for row in lines[1:int(lines[0]) + 1]:
        d, c, first = row.split()
        d, c = int(d), int(c)
        late = d - 14 if d > 14 else 0
        fine = (late - 1) * (2 * c + 1) if late > 1 else 0
        text = "due %d" % fine if fine else "clear"
        head = "L" if first == "D" else "P"
        tail = "P" if first == "D" else "L"
        print(head, "wait")
        print(head + tail + "FS", text)


main()
