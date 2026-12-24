import sys


def least_loss(S, c, u, s, v):
    best = [0] + [-1] * S  # -1: not possible yet
    for clear, pain, size, grief in zip(c, u, s, v):
        for freed in range(S, -1, -1):
            now = best[freed]
            if now < 0:
                continue
            for gain, loss in ((clear, pain), (size, grief)):
                to = min(S, freed + gain)
                if best[to] < 0 or now + loss < best[to]:
                    best[to] = now + loss
        answer = best[S]  # viz: app
    return answer


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(least_loss(d[1], d[2::4], d[3::4], d[4::4], d[5::4]))


main()
