import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = sorted(data[2:2 + n], reverse=True)
    blocks = list(zip(data[2 + n::2], data[3 + n::2]))
    starts = [0] + [e for s, e in blocks]
    ends = [s for s, e in blocks] + [10**18]
    used = starts[:]
    finish = 0
    for x in t:
        g = next(g for g in range(len(ends)) if used[g] + x <= ends[g])
        used[g] += x
        finish = max(finish, used[g])
    print(finish)


main()
