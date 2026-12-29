import json


def cut_manual(lines, size):
    parts = []

    def end_of(at):
        end = at + 1
        while end < len(lines) and not 0 < lines[end][0] <= lines[at][0]:
            end += 1
        return end

    def cut(at, end):
        head = lines[at][1]
        words = sum(len(text.split()) for level, text in lines[at + 1:end] if level == 0)
        if words == 0:
            return
        if words <= size:
            parts.append({"head": head, "lines": [text for _, text in lines[at + 1:end]]})
            return
        k, room = at + 1, 0
        while k < end and lines[k][0] == 0:
            if any(level for level, _ in lines[at + 1:end]):
                k += 1
                continue
            text = lines[k][1].split()
            if len(text) > size:
                for b in range(0, len(text), size):
                    parts.append({"head": head, "lines": [" ".join(text[b:b + size])]})
                room = 0
            elif len(text) <= room:
                parts[-1]["lines"].append(lines[k][1])
                room -= len(text)
            else:
                parts.append({"head": head, "lines": [lines[k][1]]})
                room = size - len(text)
            k += 1
        while k < end:
            cut(k, end_of(k))
            k = end_of(k)

    at = 0
    while at < len(lines):
        cut(at, end_of(at))
        at = end_of(at)
    return parts


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut_manual(case["lines"], case["size"]), sort_keys=True))


main()
