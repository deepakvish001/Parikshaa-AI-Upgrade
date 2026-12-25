import sys


def main():
    data = sys.stdin.read().split()
    title = [data[0], data[2]]
    total = [int(data[1]), int(data[3])]
    free = total[:]
    q = int(data[4])
    for j in range(q):
        t = data[5 + 2 * j]
        i = int(data[6 + 2 * j]) - 1
        if t == "1":
            free[i] = max(free[i] - 1, 0)
        else:
            free[i] = min(free[i] + 1, total[i])
        if free[i]:
            print(f"{title[i]}: {free[i]} of {total[i]} free")
        else:
            print(f"{title[i]}: all {total[i]} out")


main()
