import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        w, m = data[at], data[at + 1]
        shots = data[at + 2:at + 2 + m]
        at += 2 + m
        for i, x in enumerate(shots, 1):
            if x == -1:
                print(f"error shot {i} is dim")
            elif x == -2:
                print(f"error shot {i} is lost")
            else:
                print("ok", 3 * x + 1)
        print("workers", min(w, m), "peak", min(w, m))


main()
