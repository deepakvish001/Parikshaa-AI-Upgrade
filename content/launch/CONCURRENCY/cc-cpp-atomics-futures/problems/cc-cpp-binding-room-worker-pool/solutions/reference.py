import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        w, m = data[at], data[at + 1]
        pages = data[at + 2:at + 2 + m]
        at += 2 + m
        check = sum(i * p * p for i, p in enumerate(pages, 1))
        busy = min(w, m)
        order = "yes" if w == 1 else "-"
        print("done", m, "check", check, "workers", busy, "peak", busy, "order", order)


main()
