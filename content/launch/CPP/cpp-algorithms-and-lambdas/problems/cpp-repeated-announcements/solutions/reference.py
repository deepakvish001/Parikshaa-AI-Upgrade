import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    kept = []
    for i in range(n):
        call = data[1 + 2 * i] + " " + data[2 + 2 * i]
        if not kept or kept[-1] != call:
            kept.append(call)
    print(n - len(kept))
    print(len(kept))
    for call in kept:
        print(call)


main()
