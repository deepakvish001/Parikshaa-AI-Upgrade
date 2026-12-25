import sys

s = sys.stdin.read().split()[0]
found = set()
path = []


def go(i):
    if i == len(s):
        found.add("".join(path))
        return
    for choice in (s[i].upper(), s[i].lower()):
        path.append(choice)
        go(i + 1)
        path.pop()


go(0)
print("\n".join(sorted(found)))
