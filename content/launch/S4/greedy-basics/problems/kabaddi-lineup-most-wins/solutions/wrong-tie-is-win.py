import sys

# Right greedy, wrong comparison: counts a raider of equal strength as a win (>=), but a tie is not a win.


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    r = sorted(int(x) for x in data[1:1 + n])
    d = sorted(int(x) for x in data[1 + n:1 + 2 * n])
    wins = 0
    for k in range(n):
        if wins < n and r[k] >= d[wins]:
            wins += 1
    print(wins)


main()
