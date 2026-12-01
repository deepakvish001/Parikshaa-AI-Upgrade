import sys


def finish_time(cook, eat):
    # One tawa: the plates are cooked one after another, from minute 0.
    # Friend i's plate takes cook[i] minutes on the tawa, then the friend eats for eat[i] minutes.
    # Exchange argument: the slowest eater should get the plate first, so sort by eat, largest first.
    order = sorted(range(len(cook)), key=lambda i: -eat[i])
    clock = 0
    best = 0
    for i in order:
        c, e = cook[i], eat[i]
        clock += c  # viz: cook
        done = clock + e
        best = max(best, done)  # viz: done
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        cook = [0] * n
        eat = [0] * n
        for i in range(n):
            cook[i] = int(data[pos])
            eat[i] = int(data[pos + 1])
            pos += 2
        out.append(str(finish_time(cook, eat)))
    sys.stdout.write("\n".join(out) + "\n")


main()
