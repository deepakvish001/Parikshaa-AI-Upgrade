import sys


def main():
    import itertools
    d = sys.stdin.read().split()
    n, mood = int(d[0]), d[1]
    answer = 0
    for row in itertools.permutations(range(1, n + 1)):
        happy = True
        for i, h in enumerate(row):
            near = row[max(0, i - 1):i] + row[i + 1:i + 2]
            if mood[h - 1] == "P" and any(x > h for x in near):
                happy = False
                break
            if mood[h - 1] == "S" and any(x < h for x in near):
                happy = False
                break
        answer += happy
    print(answer % 1000000007)


main()
