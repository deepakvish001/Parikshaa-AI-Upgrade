import sys

# Read whole LINES, not tokens: a note's text has spaces in it, and only the line knows where it
# ends. A blank line (empty or only spaces) is skipped and does not count as a command.
# For each name we keep [count, total, best] up to date, so sum and max are O(1).
out = []
stats = {}
notes = {}


def main():
    lines = sys.stdin.buffer.read().decode().split("\n")
    m = int(lines[0])
    done = 0
    i = 1
    while done < m:
        line = lines[i]
        i += 1
        if line.strip(" ") == "":
            continue                                                           # viz: skip
        done += 1
        cmd, rest = line.split(" ", 1)
        if cmd == "note":
            name, text = rest.split(" ", 1)      # text = everything after the name, spaces kept
            notes[name] = text                                                 # viz: note
        elif cmd == "add":
            parts = rest.split(" ")
            name, k = parts[0], int(parts[1])
            st = stats.setdefault(name, [0, 0, None])
            for s in parts[2:2 + k]:
                a = int(s)
                st[0] += 1
                st[1] += a
                if st[2] is None or a > st[2]:
                    st[2] = a
            total = st[1]                                                      # viz: add
        elif cmd == "sum":
            st = stats.get(rest)
            out.append(str(st[1] if st else 0))                                # viz: sum
        elif cmd == "max":
            st = stats.get(rest)
            out.append("EMPTY" if st is None or st[0] == 0 else str(st[2]))    # viz: max
        else:
            out.append(notes.get(rest, "NO NOTE"))                             # viz: show
    sys.stdout.write("\n".join(out) + "\n")


main()
