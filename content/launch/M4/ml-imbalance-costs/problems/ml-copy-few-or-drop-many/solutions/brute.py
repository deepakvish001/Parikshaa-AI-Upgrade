import sys


def level_rows(label, key, draw):
    rows = {c: [i for i in range(len(label)) if label[i] == c] for c in sorted(set(label))}
    small = min(len(r) for r in rows.values())
    big = max(len(r) for r in rows.values())
    kept, copies = [], []
    left = list(draw)[::-1]
    for r in rows.values():
        kept += sorted(r, key=lambda i: (key[i], i))[:small]
        for _ in range(big - len(r)):
            copies.append(r[left.pop() * len(r) // 10000])
    return sorted(kept), copies


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        w = data[at + 1 + 2 * n]
        label, key = data[at + 1:at + 1 + n], data[at + 1 + n:at + 1 + 2 * n]
        at += 2 + 2 * n
        draw = data[at:at + w]
        at += w
        for rows in level_rows(label, key, draw):
            print(" ".join(map(str, [len(rows)] + rows)))


main()
