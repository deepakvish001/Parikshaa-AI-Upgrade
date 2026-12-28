import sys


def letter_bytes(c):
    if c < 128:
        return [c]
    if c < 2048:
        return [192 + c // 64, 128 + c % 64]
    if c < 65536:
        return [224 + c // 4096, 128 + c // 64 % 64, 128 + c % 64]
    return [240 + c // 262144, 128 + c // 4096 % 64, 128 + c // 64 % 64, 128 + c % 64]


def chunk_ids(chunk, words):
    for k, w in enumerate(words):
        if w == chunk:
            return [k]
    return [len(words) + b for c in chunk for b in letter_bytes(c)]


def to_ids(text, words):
    ids, run = [], []
    for c in text:
        if c in (9, 10, 32):
            if run:
                ids += chunk_ids(run, words)
            ids += chunk_ids([c], words)
            run = []
        else:
            run.append(c)
    if run:
        ids += chunk_ids(run, words)
    return ids


def to_text(ids, words):
    out, at, v = [], 0, len(words)
    while at < len(ids):
        if ids[at] < v:
            out += words[ids[at]]
            at += 1
            continue
        first = ids[at] - v
        size, value = 1, first
        if first >= 240:
            size, value = 4, first - 240
        elif first >= 224:
            size, value = 3, first - 224
        elif first >= 192:
            size, value = 2, first - 192
        for i in ids[at + 1:at + size]:
            value = value * 64 + i - v - 128
        out.append(value)
        at += size
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        v = data[at]
        at += 1
        rows = []
        for _ in range(v + 1):
            rows.append(data[at + 1:at + 1 + data[at]])
            at += 1 + data[at]
        ids = to_ids(rows[-1], rows[:-1])
        back = to_text(ids, rows[:-1])
        print(*([len(ids)] + ids))
        print(*([len(back)] + back))


main()
