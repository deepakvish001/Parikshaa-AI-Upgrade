import sys


def is_point(ch):
    c = ord(ch)
    return 0x1F300 <= c <= 0x1F64F or 0x1F680 <= c <= 0x1F6FF or 0x1F900 <= c <= 0x1F9FF or 0x2600 <= c <= 0x27BF


def unit_end(text, i):
    if i >= len(text) or not is_point(text[i]):
        return i
    i += 1
    while i < len(text) and (ord(text[i]) == 0xFE0F or 0x1F3FB <= ord(text[i]) <= 0x1F3FF):
        i += 1
    return i


def mask_chat(text):
    pieces, links, smileys, i = [], 0, 0, 0
    while i < len(text):
        head = 0
        for start in ("http://", "https://", "www."):
            if text[i:i + len(start)].lower() == start:
                head = len(start)
        if head:
            end = i + head
            while end < len(text) and text[end] != " ":
                end += 1
            while end > i + head and text[end - 1] in ".,!?":
                end -= 1
            if end > i + head:
                pieces.append("<url>")
                links += 1
                i = end
                continue
        pieces.append(text[i])
        i += 1
    done, i = [], 0
    while i < len(pieces):
        if pieces[i] == "<url>":
            done.append("<url>")
            i += 1
            continue
        j = i
        while j < len(pieces) and pieces[j] != "<url>":
            j += 1
        run = "".join(pieces[i:j])
        i, k = j, 0
        while k < len(run):
            end = unit_end(run, k)
            if end == k:
                done.append(run[k])
                k += 1
                continue
            while end < len(run) and ord(run[end]) == 0x200D and unit_end(run, end + 1) > end + 1:
                end = unit_end(run, end + 1)
            done.append("<emoji>")
            smileys += 1
            k = end
    return "".join(done), links, smileys


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        text = ""
        for part in row.rstrip("\r").split("{"):
            if "}" in part:
                code, rest = part.split("}")
                text += chr(int(code, 16)) + rest
            else:
                text += part
        new, links, smileys = mask_chat(text)
        print(links, smileys)
        print("".join(c if ord(c) < 127 else "{%X}" % ord(c) for c in new))


main()
