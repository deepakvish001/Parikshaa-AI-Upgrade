import sys


def main():
    l, r = map(int, sys.stdin.read().split())
    total = 0
    for x in range(l, r + 1):
        strip = [int(c) for c in str(x)]
        best = [0] * (len(strip) + 1)
        for left in range(1, len(strip) + 1):
            choices = []
            for take in (1, 2):
                if take <= left:
                    choices.append(sum(strip[left - take:left]) - best[left - take])
            best[left] = max(choices)
        if best[-1] > 0:
            total += 1
    print(total)


main()
