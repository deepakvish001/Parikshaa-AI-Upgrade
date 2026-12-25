import sys


def main():
    data = sys.stdin.read().split("\n")
    drafts = [data[0]]
    q = int(data[1])
    for i in range(q):
        parts = data[2 + i].split()
        if parts[0] == "show":
            print(drafts[int(parts[1])])
            continue
        op, x, y = parts
        now = drafts[-1]
        if op == "up":
            now = now.upper()
        elif op == "low":
            now = now.lower()
        elif op == "add":
            now = now + x
        else:
            now = "".join(y if c == x else c for c in now)
        drafts.append(now)
    print(drafts[-1])


main()
