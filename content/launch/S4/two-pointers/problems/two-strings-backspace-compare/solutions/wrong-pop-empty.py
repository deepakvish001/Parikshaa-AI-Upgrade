import sys

# Bug: on '#' it always removes the last letter, even when the text is empty. A log that starts
# with '#' (or presses '#' more times than it typed letters) pops from an empty list and crashes.
data = sys.stdin.buffer.read().split()
t = int(data[0])


def final(keys):
    text = []
    for ch in keys.decode():
        if ch == "#":
            text.pop()
        else:
            text.append(ch)
    return text


out = []
for k in range(t):
    out.append("YES" if final(data[1 + 2 * k]) == final(data[2 + 2 * k]) else "NO")
print("\n".join(out))
