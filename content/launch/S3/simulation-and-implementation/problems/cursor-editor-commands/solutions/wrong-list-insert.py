import sys

# Bug: correct, but slow. The text is 1 Python list and the cursor an index, so
# typing or erasing in the middle shifts every letter to its right. After 250000
# letters, Home followed by 250000 more letters shifts about 9*10^10 list slots.
def main():
    data = sys.stdin.buffer.read().split()
    keys = data[1].decode()
    text = []
    cur = 0
    for key in keys:
        if key >= "a":
            text.insert(cur, key)
            cur += 1
        elif key == "L":
            if cur > 0:
                cur -= 1
        elif key == "R":
            if cur < len(text):
                cur += 1
        elif key == "B":
            if cur > 0:
                del text[cur - 1]
                cur -= 1
        elif key == "D":
            if cur < len(text):
                del text[cur]
        elif key == "H":
            cur = 0
        else:
            cur = len(text)
    sys.stdout.write(("".join(text) or "EMPTY") + "\n")


main()
