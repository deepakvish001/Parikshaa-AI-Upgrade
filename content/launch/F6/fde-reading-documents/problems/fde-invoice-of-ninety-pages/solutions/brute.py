import json

for _ in range(int(input())):
    c = json.loads(input())
    lines, size = c["lines"], c["size"]
    firsts = [i for i, x in enumerate(lines) if x.startswith("* ")]
    entries = []
    for at, end in zip(firsts, firsts[1:] + [len(lines)]):
        more = [i for i in range(at + 1, end) if lines[i].startswith("  ")]
        words, pieces = [lines[at][2:]], None
        for i in more:
            text = lines[i].strip()
            if text.startswith("pieces "):
                pieces = int(text[7:])
            else:
                words.append(text)
        entries.append({"first": at, "last": max(more + [at]), "goods": " ".join(words), "pieces": pieces})
    calls, at, count = [], 0, size
    while True:
        calls.append([at, count])
        if at + count >= len(lines):
            break
        inside = [f for f in firsts if at <= f < at + count]
        if inside and inside[-1] == at:
            count += count
        else:
            at, count = (inside[-1] if inside else at + count), size
    print(json.dumps({"calls": calls, "entries": entries}, sort_keys=True))
