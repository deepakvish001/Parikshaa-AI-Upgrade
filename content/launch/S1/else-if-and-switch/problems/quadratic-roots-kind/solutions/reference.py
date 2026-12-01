import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])                # viz: read
    disc = b * b - 4 * a * c                                           # viz: disc
    if disc > 0:
        ans = "TWO"                                                    # viz: rung
    elif disc == 0:
        ans = "ONE"
    else:
        ans = "NONE"
    print(ans)                                                         # viz: print


main()
