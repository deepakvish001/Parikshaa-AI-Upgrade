import sys


def main():
    data = iter(sys.stdin.read().split())
    q, gap = int(next(data)), int(next(data))
    saved = {}
    for _ in range(q):
        op = next(data)
        start = int(next(data))
        if op == "B":
            end = int(next(data))
            ok = all(end + gap <= s or e + gap <= start for s, e in saved.items())
            if ok:
                saved[start] = end
            print(int(ok))
        else:
            print(int(saved.pop(start, None) is not None))


main()
