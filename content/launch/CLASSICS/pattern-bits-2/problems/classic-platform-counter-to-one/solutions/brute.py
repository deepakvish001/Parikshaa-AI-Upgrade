import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for word in data[1:]:
        level = [int(word)]
        seen = set(level)
        steps = 0
        while 1 not in seen:
            steps += 1
            after = []
            for x in level:
                for y in ([x // 2] if x % 2 == 0 else [x - 1, x + 1]):
                    if y not in seen:
                        seen.add(y)
                        after.append(y)
            level = after
        out.append(steps)
    print(*out)


main()
