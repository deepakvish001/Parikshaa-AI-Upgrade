import sys

# Plainly correct: type each log into a list, as a keyboard would: a letter is appended, a '#'
# removes the last letter if there is one. Then compare the 2 final texts.
data = sys.stdin.read().split()
t = int(data[0])


def final(keys):
    text = []
    for ch in keys:
        if ch == "#":
            if text:
                text.pop()
        else:
            text.append(ch)
    return text


out = []
for k in range(t):
    out.append("YES" if final(data[1 + 2 * k]) == final(data[2 + 2 * k]) else "NO")
print("\n".join(out))
