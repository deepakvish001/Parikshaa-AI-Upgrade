import sys


def main():
    data = sys.stdin.read().split()
    n, q, w, l = map(int, data[:4])
    past = set()
    for i in range(n):
        a, b = int(data[4 + 2 * i]), int(data[5 + 2 * i])
        past.update(range(a, b + 1))
    answers = []
    for s in map(int, data[4 + 2 * n:]):
        inside = set(past)
        stay = 0
        while True:
            day = s + stay
            inside.add(day)
            if sum(1 for x in range(day - w + 1, day + 1) if x in inside) > l:
                break
            stay += 1
        answers.append(stay)
    print(*answers)


main()
