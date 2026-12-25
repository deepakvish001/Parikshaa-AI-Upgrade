import sys


def main():
    data = sys.stdin.read().split()
    dp = [0]
    for x in data[1:]:
        pay = int(x)
        new = [-1] * (len(dp) + 1)
        for t, have in enumerate(dp):
            if have < 0:
                continue
            down = t - 1 if t else 0
            if have > new[down]:
                new[down] = have
            got = have + (pay >> t)
            if got > new[t + 1]:
                new[t + 1] = got
        dp = new
    print(max(dp))


main()
