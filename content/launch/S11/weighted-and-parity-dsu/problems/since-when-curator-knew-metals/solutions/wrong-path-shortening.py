import sys


def since_when(n, diary):
    # diary holds (kind, a, b, t); t is 0 for a question. Return (line, 0/1) or (-1, -1) per question.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    flip = [0] * (n + 1)
    born = [1 << 30] * (n + 1)
    out = []
    for line, (kind, a, b, t) in enumerate(diary, 1):
        if kind == 1:
            pa = pb = 0
            start = a
            while parent[a] != a:
                pa ^= flip[a]
                a = parent[a]
            if start != a:
                parent[start] = a
                flip[start] = pa
            while parent[b] != b:
                pb ^= flip[b]
                b = parent[b]
            if a != b:
                if size[a] < size[b]:
                    a, b = b, a
                parent[b] = a
                flip[b] = pa ^ pb ^ t
                born[b] = line  # viz: join
                size[a] += size[b]
            continue
        last = side = 0
        while a != b:
            if born[a] > born[b]:
                a, b = b, a
            if parent[a] == a:
                last = side = -1
                break
            last = born[a]
            side ^= flip[a]
            a = parent[a]
        out.append((last, side))  # viz: ask
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    pos = 2
    diary = []
    for _ in range(q):
        kind, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        t = 0
        if kind == 1:
            t = int(data[pos])
            pos += 1
        diary.append((kind, a, b, t))
    for line, side in since_when(n, diary):
        if line < 0:
            print("unknown")
        else:
            print(line, "different" if side else "same")


main()
