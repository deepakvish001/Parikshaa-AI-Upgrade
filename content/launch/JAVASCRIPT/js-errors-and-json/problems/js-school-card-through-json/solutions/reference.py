import json
import sys


def number(word):
    x = float(word)
    return int(x) if x.is_integer() else x


def main():
    lines = sys.stdin.read().split("\n")
    row = 1
    out = []
    for _ in range(int(lines[0])):
        k = int(lines[row])
        row += 1
        sent = {}
        dropped = []
        nulled = []
        holes = 0
        for _ in range(k):
            parts = lines[row].split()
            row += 1
            key, kind = parts[0], parts[1]
            if kind in ("undef", "fn"):
                dropped.append(key)
            elif kind in ("nan", "inf"):
                sent[key] = None
                nulled.append(key)
            elif kind == "null":
                sent[key] = None
            elif kind == "num":
                sent[key] = number(parts[2])
            elif kind == "str":
                sent[key] = parts[2]
            elif kind == "bool":
                sent[key] = parts[2] == "true"
            else:
                items = []
                for word in parts[3:]:
                    if word in ("nan", "inf", "undef", "fn"):
                        holes += 1
                        items.append(None)
                    elif word == "null":
                        items.append(None)
                    else:
                        items.append(number(word))
                sent[key] = items
        out.append(json.dumps(sent, separators=(",", ":"), ensure_ascii=False))
        out.append("dropped: " + (" ".join(dropped) or "-"))
        out.append("nulled: " + (" ".join(nulled) or "-"))
        out.append("holes: %d" % holes)
    print("\n".join(out))


main()
