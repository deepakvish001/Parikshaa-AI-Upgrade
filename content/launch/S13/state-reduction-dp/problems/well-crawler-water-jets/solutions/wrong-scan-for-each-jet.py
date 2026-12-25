import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, t, start = data[:3]
    good = [(start, start)]
    hauls, at = 0, 3
    for _ in range(t):
        c = data[at]
        wet = data[at + 1:at + 1 + c]
        at += 1 + c
        grown = []
        for a, b in good:
            a, b = max(1, a - 1), min(m, b + 1)
            if grown and a <= grown[-1][1] + 1:
                grown[-1] = (grown[-1][0], b)
            else:
                grown.append((a, b))
        for turn in range(2):
            cut = grown
            for x in wet:
                for i in range(len(cut)):
                    a, b = cut[i]
                    if a <= x <= b:
                        cut[i:i + 1] = [p for p in ((a, x - 1), (x + 1, b)) if p[0] <= p[1]]
                        break
            if cut:
                break
            if turn == 1:
                print(-1)
                return
            hauls += 1
            grown = [(1, m)]
        good = cut
    print(hauls)


main()
