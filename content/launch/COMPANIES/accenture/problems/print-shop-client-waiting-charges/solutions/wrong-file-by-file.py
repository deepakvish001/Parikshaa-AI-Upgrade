import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, s = d[:3]
    rate = [0] + d[3:3 + n]
    files = list(zip(d[3 + n::2], d[4 + n::2]))
    files.sort(key=lambda f: (f[1] / rate[f[0]], f[0]))
    left = [0] * (n + 1)
    for c, t in files:
        left[c] += 1
    clock = total = last = 0
    done = []
    for c, t in files:
        if c != last:
            clock += s
            last = c
        clock += t
        left[c] -= 1
        if not left[c]:
            total += rate[c] * clock
            done.append(c)
    print(total)
    print(*done)


main()
