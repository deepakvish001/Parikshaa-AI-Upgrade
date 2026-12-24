import sys


def least_loss(S, c, u, s, v):
    best = [0] + [-1] * S  # -1: not possible yet
    for clear, pain, size, grief in zip(c, u, s, v):
        for gain, loss in ((clear, pain), (size, grief)):
            for freed in range(S, -1, -1):
                to = min(S, freed + gain)
                if best[freed] >= 0 and (best[to] < 0 or best[freed] + loss < best[to]):
                    best[to] = best[freed] + loss
        answer = best[S]  # viz: app
    return answer


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(least_loss(d[1], d[2::4], d[3::4], d[4::4], d[5::4]))


main()
