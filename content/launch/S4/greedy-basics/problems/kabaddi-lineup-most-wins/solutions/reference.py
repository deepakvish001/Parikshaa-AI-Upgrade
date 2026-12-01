import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    r = sorted(int(x) for x in data[1:1 + n])           # our raiders, weakest first
    d = sorted(int(x) for x in data[1 + n:1 + 2 * n])   # their defenders, weakest first
    wins = 0   # d[0..wins-1] are beaten; d[wins] is the weakest defender not beaten yet
    rest = 0   # raiders who cannot beat anyone left; they will face the leftover defenders
    for k in range(n):
        if wins < n and r[k] > d[wins]:
            wins += 1   # viz: win
        else:
            rest += 1   # viz: rest
    print(wins)


main()
