import sys


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        a = list(map(int, lines[i].split()))
        k, t, jams = a[0], a[1], a[2:]
        errors = ["train"] if t else []
        for g in range(k, 0, -1):
            if jams[g - 1]:
                errors.append(f"gate {g}")
        print(f"closed {k}: {', '.join(errors) if errors else 'ok'}")


main()
