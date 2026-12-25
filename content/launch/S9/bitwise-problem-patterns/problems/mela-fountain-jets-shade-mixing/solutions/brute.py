import sys


def main():
    data = sys.stdin.read().split()
    n, s, t = int(data[0]), int(data[1]), int(data[2])
    a = tuple(int(v) for v in data[3:])
    seen = {a: 0}
    history = [a]
    for second in range(1, t + 1):
        a = tuple(v if i < s else v ^ a[i - s] for i, v in enumerate(a))
        if a in seen:
            start = seen[a]
            a = history[start + (t - start) % (second - start)]
            break
        seen[a] = second
        history.append(a)
    print(*a)


main()
