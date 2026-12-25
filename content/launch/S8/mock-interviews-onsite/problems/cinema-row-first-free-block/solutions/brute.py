import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    taken = [False] * (n + 1)
    out, i = [], 2
    for _ in range(q):
        if data[i] == "B":
            k = int(data[i + 1])
            i += 2
            run, found = 0, 0
            for seat in range(1, n + 1):
                run = 0 if taken[seat] else run + 1
                if run == k:
                    found = seat - k + 1
                    break
            if found:
                for seat in range(found, found + k):
                    taken[seat] = True
            out.append(found)
        else:
            x, k = int(data[i + 1]), int(data[i + 2])
            i += 3
            for seat in range(x, x + k):
                taken[seat] = False
    print(*out)


main()
