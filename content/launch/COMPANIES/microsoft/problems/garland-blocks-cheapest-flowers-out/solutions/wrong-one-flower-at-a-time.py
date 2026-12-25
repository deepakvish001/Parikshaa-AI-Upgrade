import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    lim = [int(x) for x in data[1:27]]
    cost = [int(x) for x in data[27:]]
    total = 0
    rest = []
    for i, ch in enumerate(s):
        if lim[ord(ch) - 97] == 0:
            total += cost[i]
        else:
            rest.append(i)
    again = True
    while again:
        again = False
        start = 0
        for end in range(len(rest)):
            if s[rest[end]] != s[rest[start]]:
                start = end
            if end - start + 1 > lim[ord(s[rest[end]]) - 97]:
                drop = min(range(start, end + 1), key=lambda k: cost[rest[k]])
                total += cost[rest[drop]]
                rest.pop(drop)
                again = True
                break
    print(total)


main()
