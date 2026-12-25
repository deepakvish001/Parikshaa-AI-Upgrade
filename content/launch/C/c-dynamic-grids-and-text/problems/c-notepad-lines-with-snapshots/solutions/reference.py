import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    p = 1
    text = []
    saved = []
    out = []
    for _ in range(q):
        cmd = data[p]
        p += 1
        if cmd == "save":
            saved.append(list(text))
            continue
        i = int(data[p]) - 1
        p += 1
        word = None
        if cmd in ("insert", "type"):
            word = data[p]
            p += 1
        limit = len(saved) if cmd == "load" else len(text) + 1 if cmd == "insert" else len(text)
        if i >= limit:
            out.append("no")
        elif cmd == "insert":
            text.insert(i, word)
        elif cmd == "type":
            text[i] += word
        elif cmd == "delete":
            del text[i]
        elif cmd == "load":
            text = list(saved[i])
        else:
            out.append(f"{len(text[i])} {text[i][-10:]}")
    out.append(f"text {len(text)}")
    out.extend(text)
    print("\n".join(out))


main()
