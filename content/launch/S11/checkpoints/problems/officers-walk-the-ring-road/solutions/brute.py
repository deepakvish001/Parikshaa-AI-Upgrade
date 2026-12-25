import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    people = [i for i in range(n) for _ in range(data[1 + i])]
    places = [i for i in range(n) for _ in range(data[1 + n + i])]
    for d in range(n + 1):
        owner = [-1] * len(places)

        def place(p, seen):
            for q, spot in enumerate(places):
                gap = abs(people[p] - spot)
                if min(gap, n - gap) <= d and q not in seen:
                    seen.add(q)
                    if owner[q] < 0 or place(owner[q], seen):
                        owner[q] = p
                        return True
            return False

        if all(place(p, set()) for p in range(len(people))):
            print(d)
            return


main()
