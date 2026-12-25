import sys


def main():
    data = sys.stdin.read().split()
    n, length, q = int(data[0]), int(data[1]), int(data[2])
    at = [2 * int(x) for x in data[3:3 + n]]
    way = [1 if c == "E" else -1 for c in data[3 + n]]
    on = list(range(n))
    gone = []
    second = 0
    while on:
        second += 1
        for i in on:
            at[i] += way[i]
        here = {}
        for i in on:
            here.setdefault(at[i], []).append(i)
        for spot, group in here.items():
            if len(group) == 2 or spot == 0:
                for i in group:
                    way[i] = -way[i]
        for i in list(on):
            if at[i] == 2 * length:
                gone.append((i + 1, second // 2))
                on.remove(i)
    for k in data[4 + n:4 + n + q]:
        print(*gone[int(k) - 1])


main()
