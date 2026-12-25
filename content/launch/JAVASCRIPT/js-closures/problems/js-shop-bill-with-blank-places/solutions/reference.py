import sys


def main():
    words = iter(sys.stdin.read().split())
    templates = [None]
    for _ in range(int(next(words))):
        kind = next(words)
        j = int(next(words))
        items = [next(words) for _ in range(int(next(words)))]
        if kind == "B":
            templates.append((j, items))
            continue
        args = items
        while j != 0:
            parent, preset = templates[j]
            merged = []
            pos = 0
            for item in preset:
                if item != "_":
                    merged.append(item)
                elif pos < len(args):
                    merged.append(args[pos])
                    pos += 1
                else:
                    merged.append("x")
            args = merged + args[pos:]
            j = parent
        print(" ".join(args) if args else "-")


main()
