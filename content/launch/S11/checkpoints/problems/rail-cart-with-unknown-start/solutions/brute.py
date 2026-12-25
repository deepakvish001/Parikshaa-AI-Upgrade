import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, w = data[0], data[1]
    d = data[2:]
    answer = 0
    for l in range(n):
        places = set(range(w + 1))
        for r in range(l, n):
            places = {min(w, max(0, p + d[r])) for p in places}
            if len(places) == 1:
                answer += 1
    print(answer)


main()
