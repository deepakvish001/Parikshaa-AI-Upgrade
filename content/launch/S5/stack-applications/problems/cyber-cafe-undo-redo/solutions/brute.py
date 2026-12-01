import sys

# Brute force: keep every version of the text. undo/redo move along the list of versions;
# a new edit drops the versions after the current one. Each edit copies the text.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
versions = [""]
at = 0  # index of the current version
out = []
for _ in range(q):
    c = data[pos]
    pos += 1
    text = versions[at]
    if c == "T":
        ch = data[pos]
        pos += 1
        del versions[at + 1:]
        versions.append(text + ch)
        at += 1
    elif c == "D":
        k = int(data[pos])
        pos += 1
        if text:
            del versions[at + 1:]
            versions.append(text[:max(0, len(text) - k)])
            at += 1
    elif c == "U":
        if at > 0:
            at -= 1
    elif c == "R":
        if at + 1 < len(versions):
            at += 1
    else:
        p = int(data[pos])
        pos += 1
        out.append(text[p - 1] if p <= len(text) else "-")
print("\n".join(out))
