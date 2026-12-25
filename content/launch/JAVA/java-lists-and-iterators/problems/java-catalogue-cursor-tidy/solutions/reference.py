import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, cap = d[0], d[1]
    done = []
    for x in d[2:2 + n]:
        if x == -1:
            if not done:
                continue
            x = done[-1]
        if x == 0:
            continue
        full = (x - 1) // cap
        done.extend([cap] * full)
        done.append(x - full * cap)
    print(len(done))
    print(" ".join(map(str, done)) if done else "-")


main()
