import sys


def main():
    data = sys.stdin.read().split()
    order = sorted((int(x) for x in data[1:]), key=abs)
    n = len(order)
    used = [False] * n
    for i in range(n):
        if used[i]:
            continue
        want = 2 * order[i]
        for j in range(i + 1, n):
            if not used[j] and order[j] == want:
                used[j] = True
                break
        else:
            print("NO")
            return
    print("YES")


main()
