import sys


def cut(parts, k):
    seen = 0
    for i, (s, c, d) in enumerate(parts):
        if seen == k:
            return i
        if seen + c > k:
            o = k - seen
            if d:
                parts[i:i + 1] = [(s + c - o, o, d), (s, c - o, d)]
            else:
                parts[i:i + 1] = [(s, o, d), (s + o, c - o, d)]
            return i + 1
        seen += c
    return len(parts)


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    parts = [(1, n, 0)]
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            l, r = next(data), next(data)
            i = cut(parts, l - 1)
            j = cut(parts, r)
            parts[i:j] = [(s, c, d ^ 1) for s, c, d in parts[i:j]][::-1]
        elif kind == 2:
            l, r, k = next(data), next(data), next(data)
            i = cut(parts, l - 1)
            j = cut(parts, r)
            moved = parts[i:j]
            del parts[i:j]
            at = cut(parts, k - 1)
            parts[at:at] = moved
        elif kind == 3:
            p, seen = next(data), 0
            for s, c, d in parts:
                if seen + c >= p:
                    o = p - seen - 1
                    print(s + (c - 1 - o if d else o))
                    break
                seen += c
        else:
            x, seen = next(data), 0
            for s, c, d in parts:
                if s <= x < s + c:
                    print(seen + 1 + (s + c - 1 - x if d else x - s))
                    break
                seen += c


main()
