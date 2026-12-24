import sys


def main():
    titles = sys.stdin.read().split()[1:]
    best = None
    for title in titles:
        rungs = 0
        for other in titles:
            if title[:len(other)] == other:
                rungs += 1
        if best is None or (-rungs, title) < best:
            best = (-rungs, title)
    print(-best[0], best[1])


main()
