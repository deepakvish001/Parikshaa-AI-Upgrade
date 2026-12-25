import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:]]
    top = max(a)
    best = {0: 0}
    for i in range(n - 1):
        new = {}
        for now in range(top + 1):
            for before, total in best.items():
                if before + now >= a[i]:
                    if now not in new or total + now < new[now]:
                        new[now] = total + now
        best = new
    sips = min(total for last, total in best.items() if last >= a[-1])
    print(2 * sips - sum(a))


main()
