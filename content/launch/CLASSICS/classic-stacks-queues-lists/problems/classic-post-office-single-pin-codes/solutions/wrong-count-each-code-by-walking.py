import sys


def main():
    data = sys.stdin.read().split()
    values = [int(x) for x in data[1:]]
    kept = []
    for v in values:
        times = 0
        for w in values:
            if w == v:
                times += 1
        if times == 1:
            kept.append(v)
    print(" ".join(map(str, kept)) if kept else "-")


main()
