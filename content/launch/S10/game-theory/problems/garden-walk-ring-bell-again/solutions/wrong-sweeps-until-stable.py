import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    bell = data[2]
    out = [[] for _ in range(n)]
    for i in range(m):
        out[int(data[3 + 2 * i]) - 1].append(int(data[4 + 2 * i]) - 1)
    res = ["D"] * n
    changed = True
    while changed:
        changed = False
        for u in range(n):
            if res[u] != "D":
                continue
            win, open_left = False, False
            for v in out[u]:
                if res[v] == "D":
                    open_left = True
                elif (res[v] == "W") == (bell[v] == "1"):
                    win = True
            if win or not open_left:
                res[u] = "W" if win else "L"
                changed = True
    print("".join(res))


main()
