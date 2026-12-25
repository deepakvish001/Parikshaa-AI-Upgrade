import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, d, q = data[:4]
    out = [[] for _ in range(n + 1)]
    pos = 4
    for _ in range(m):
        out[data[pos]].append(data[pos + 1])
        pos += 2
    s = data[pos:pos + d]
    pos += d
    answer = ""
    for _ in range(q):
        l, r = data[pos], data[pos + 1]
        pos += 2
        rest = False
        for day in range(r - 1, l - 2, -1):
            win = [False] * (n + 1)
            for bed in range(n, 0, -1):
                if not out[bed]:
                    win[bed] = rest
                else:
                    win[bed] = any(not win[x] for x in out[bed])
            rest = win[s[day]]
        answer += "1" if rest else "0"
    print(answer)


main()
