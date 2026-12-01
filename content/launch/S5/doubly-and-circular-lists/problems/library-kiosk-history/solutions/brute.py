import sys

# Brute force: keep the whole history as a plain Python list and the index of the
# current page. A visit cuts the list after the current page and appends the new one;
# back and forward move one step at a time.
data = sys.stdin.read().split()
q = int(data[0])
pages = ["home"]
idx = 0
out = []
pos = 1
for _ in range(q):
    cmd, arg = data[pos], data[pos + 1]
    pos += 2
    if cmd == "visit":
        del pages[idx + 1:]
        pages.append(arg)
        idx = len(pages) - 1
    elif cmd == "back":
        for _ in range(int(arg)):
            if idx > 0:
                idx -= 1
    else:
        for _ in range(int(arg)):
            if idx < len(pages) - 1:
                idx += 1
    out.append(pages[idx])
print("\n".join(out))
