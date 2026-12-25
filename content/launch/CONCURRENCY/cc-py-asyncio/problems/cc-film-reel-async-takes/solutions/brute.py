import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    p = 1
    for r in range(m):
        s, size = data[p], data[p + 1]
        tape = data[p + 2: p + 2 + size]
        p += 2 + size
        good = []
        used = 0
        how = "end"
        for x in tape:
            used += 1
            if x == -1:
                break
            if x > 0:
                good.append(x)
                if x == s:
                    how = "stop"
                    break
        print(" ".join(["cam", str(1000 + r)] + [str(x) for x in good] + ["reads", str(used), how]))
    print("cameras on 0")


main()
