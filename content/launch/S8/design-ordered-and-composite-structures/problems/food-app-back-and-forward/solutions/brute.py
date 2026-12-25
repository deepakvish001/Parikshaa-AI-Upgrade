import sys


def main():
    data = sys.stdin.read().split()
    q, now = int(data[0]), int(data[1])
    behind, ahead = [], []
    for i in range(q):
        op, x = data[2 + 2 * i], int(data[3 + 2 * i])
        if op == "V":
            if x != now:
                behind.append(now)
                now = x
                ahead = []
        else:
            src, dst = (behind, ahead) if op == "B" else (ahead, behind)
            while x > 0 and src:
                dst.append(now)
                now = src.pop()
                x -= 1
        print(now)


main()
