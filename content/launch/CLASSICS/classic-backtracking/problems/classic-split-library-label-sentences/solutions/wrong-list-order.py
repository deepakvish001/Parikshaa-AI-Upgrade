def main():
    data = sys.stdin.read().split()
    s = data[0]
    words = data[2:]
    n = len(s)
    ends = [False] * (n + 1)
    ends[n] = True
    for i in range(n - 1, -1, -1):
        ends[i] = any(s.startswith(w, i) and ends[i + len(w)] for w in words)
    out = []

    def cut(i, parts):
        if i == n:
            out.append(" ".join(parts))
            return
        for w in words:
            if s.startswith(w, i) and ends[i + len(w)]:
                cut(i + len(w), parts + [w])

    if ends[0]:
        cut(0, [])
    print(len(out))
    for t in out:
        print(t)


import sys
main()
