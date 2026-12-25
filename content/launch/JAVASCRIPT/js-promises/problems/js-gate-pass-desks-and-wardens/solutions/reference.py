import sys


def main():
    words = sys.stdin.read().split()
    points, m = int(words[0]), int(words[1])
    trouble = None
    out = []
    for i in range(1, m + 1):
        kind, x = words[3 * i - 1], int(words[3 * i])
        if kind in ("add", "need"):
            if trouble is not None:
                continue
            out.append(f"{i} got {points}")
            if kind == "add":
                points += x
            elif points < x:
                trouble = f"short{x}"
        else:
            if trouble is None:
                continue
            out.append(f"{i} saw {trouble}")
            if kind == "fix":
                points, trouble = x, None
            else:
                trouble = f"denied{x}"
    out.append(f"passed {points}" if trouble is None else f"stopped {trouble}")
    print("\n".join(out))


main()
