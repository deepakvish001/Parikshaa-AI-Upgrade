import sys

# Plain and slow: keep every number of every name in a list, and answer each sum and max by
# walking the whole list again. The line is cut by hand, character by character.
lines = sys.stdin.read().split("\n")
m = int(lines[0])
book = {}
notes = {}
res = []
done = 0
for line in lines[1:]:
    if done == m:
        break
    if all(ch == " " for ch in line):
        continue
    done += 1
    first = line.index(" ")
    cmd = line[:first]
    rest = line[first + 1:]
    if cmd == "note":
        second = rest.index(" ")
        notes[rest[:second]] = rest[second + 1:]
    elif cmd == "add":
        words = rest.split(" ")
        nums = book.setdefault(words[0], [])
        for w in words[2:]:
            nums.append(int(w))
    elif cmd == "sum":
        total = 0
        for a in book.get(rest, []):
            total += a
        res.append(str(total))
    elif cmd == "max":
        nums = book.get(rest, [])
        if not nums:
            res.append("EMPTY")
        else:
            best = nums[0]
            for a in nums:
                if a > best:
                    best = a
            res.append(str(best))
    else:
        res.append(notes[rest] if rest in notes else "NO NOTE")
print("\n".join(res))
