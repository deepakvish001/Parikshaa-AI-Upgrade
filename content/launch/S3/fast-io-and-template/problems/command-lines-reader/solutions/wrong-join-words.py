import sys

# Reads lines and skips blank ones, which is right, but cuts every line with split() and builds
# the note text again with " ".join(words[2:]). split() throws away HOW MANY spaces stood between
# the words, so "sum  of 3 tiffins:  pay by UPI" comes back as "sum of 3 tiffins: pay by UPI".
lines = sys.stdin.read().split("\n")
m = int(lines[0])
stats = {}
notes = {}
out = []
done = 0
i = 1
while done < m:
    words = lines[i].split()
    i += 1
    if not words:
        continue
    done += 1
    cmd, name = words[0], words[1]
    if cmd == "note":
        notes[name] = " ".join(words[2:])
    elif cmd == "add":
        st = stats.setdefault(name, [0, 0, 0])
        for s in words[3:]:
            a = int(s)
            if st[0] == 0 or a > st[2]:
                st[2] = a
            st[0] += 1
            st[1] += a
    elif cmd == "sum":
        out.append(str(stats[name][1] if name in stats else 0))
    elif cmd == "max":
        out.append("EMPTY" if name not in stats or stats[name][0] == 0 else str(stats[name][2]))
    else:
        out.append(notes.get(name, "NO NOTE"))
print("\n".join(out))
