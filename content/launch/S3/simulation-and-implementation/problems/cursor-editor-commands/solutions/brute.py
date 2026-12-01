import sys

# Plainly correct: keep the text as a Python string and the cursor as an index
# from 0 to len(text). Every key rebuilds the string with slices: O(length) per key.
data = sys.stdin.read().split()
text = ""
cur = 0
for key in data[1]:
    if "a" <= key <= "z":
        text = text[:cur] + key + text[cur:]
        cur += 1
    elif key == "L":
        cur = max(0, cur - 1)
    elif key == "R":
        cur = min(len(text), cur + 1)
    elif key == "B":
        if cur > 0:
            text = text[:cur - 1] + text[cur:]
            cur -= 1
    elif key == "D":
        if cur < len(text):
            text = text[:cur] + text[cur + 1:]
    elif key == "H":
        cur = 0
    elif key == "E":
        cur = len(text)
print(text if text else "EMPTY")
