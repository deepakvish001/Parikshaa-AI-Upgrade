import sys
from operator import sub


def main():
    data = sys.stdin.buffer.read().split()
    rows, q = int(data[0]), int(data[1])
    pos = 2
    cum = []
    for _ in range(rows):
        line = [0]
        for x in data[pos:pos + 8]:
            line.append(line[-1] + int(x))
        cum.append(line)
        pos += 8
    cache = {}
    out = []
    for _ in range(q):
        kind, h, left, w = map(int, data[pos:pos + 4])
        pos += 4
        key = (left, w)
        if key not in cache:
            part = [line[left - 1 + w] - line[left - 1] for line in cum]
            acc = [0]
            for v in part:
                acc.append(acc[-1] + v)
            cache[key] = (part, acc)
        part, acc = cache[key]
        if kind == 1:
            totals = list(map(sub, acc[h:], acc))
            best = max(totals)
            out.append(f"{totals.index(best) + 1} {best}")
        else:
            out.append(str(sum(part[int(r) - 1] for r in data[pos:pos + h])))
            pos += h
    print("\n".join(out))


main()
