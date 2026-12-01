import sys

# Bug: 2 stacks (letters left of the cursor, letters right of it, nearest on top),
# but Backspace pops the left stack without checking that it has a letter. At the
# start of the text left is empty and left.pop() raises IndexError: a crash.
def main():
    data = sys.stdin.buffer.read().split()
    keys = data[1].decode()
    left, right = [], []
    for key in keys:
        if key >= "a":
            left.append(key)
        elif key == "L":
            if left:
                right.append(left.pop())
        elif key == "R":
            if right:
                left.append(right.pop())
        elif key == "B":
            left.pop()
        elif key == "D":
            if right:
                right.pop()
        elif key == "H":
            while left:
                right.append(left.pop())
        else:
            while right:
                left.append(right.pop())
    text = "".join(left) + "".join(reversed(right))
    sys.stdout.write((text or "EMPTY") + "\n")


main()
