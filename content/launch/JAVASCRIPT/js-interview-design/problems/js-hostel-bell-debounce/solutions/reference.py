import sys


def main():
    data = sys.stdin.read().split("\n")
    m, q = map(int, data[0].split())
    waits = list(map(int, data[1].split()))
    waiting = {}
    out = []

    def fire(limit):
        while waiting:
            due = min(d for d, _ in waiting.values())
            if limit is not None and due > limit:
                return
            for k in sorted(waiting):
                if waiting[k][0] == due:
                    out.append(f"{due} {k} {waiting.pop(k)[1]}")

    for line in data[2:2 + q]:
        parts = line.split()
        t, op, k = int(parts[0]), parts[1], int(parts[2])
        fire(t)
        if op == "press":
            waiting[k] = (t + waits[k - 1], parts[3])
        elif op == "cancel":
            waiting.pop(k, None)
        elif k in waiting:
            out.append(f"{t} {k} {waiting.pop(k)[1]}")
    fire(None)
    out.append(str(len(out)))
    print("\n".join(out))


main()
