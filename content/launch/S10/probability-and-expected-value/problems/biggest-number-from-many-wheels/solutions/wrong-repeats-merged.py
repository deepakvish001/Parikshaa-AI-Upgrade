import sys


M = 998244353


def biggest_prize(wheels):
    wheels = [sorted(set(wheel)) for wheel in wheels]
    events = sorted((x, w) for w, wheel in enumerate(wheels) for x in wheel)
    top = len(events)
    inv = [0, 1] + [0] * (top - 1)
    for i in range(2, top + 1):
        inv[i] = (M - M // i) * inv[M % i] % M
    seen = [0] * len(wheels)
    empty = len(wheels)
    product = 1
    before = answer = 0
    for v, w in events:
        if seen[w] == 0:
            empty -= 1
            product = product * inv[len(wheels[w])] % M
        else:
            product = product * (seen[w] + 1) % M * inv[seen[w]] % M
        seen[w] += 1
        chance = product if empty == 0 else 0  # viz: chance
        answer = (answer + v * (chance - before)) % M
        before = chance
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    wheels = []
    for _ in range(data[0]):
        m = data[at]
        wheels.append(data[at + 1:at + 1 + m])
        at += 1 + m
    print(biggest_prize(wheels))


main()
