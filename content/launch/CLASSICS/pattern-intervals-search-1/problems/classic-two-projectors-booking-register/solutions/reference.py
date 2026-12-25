import sys


def accept_bookings(start, end):
    # start[i], end[i] are request i. Return a list with 1 (accepted) or 0 for each request.
    asked = list(zip(start, end))
    taken = []
    twice = []
    answer = []
    for i in range(len(asked)):
        s, e = asked[i]  # viz: ask
        fine = True
        for a, b in twice:
            if s < b and a < e:
                fine = False
                break
        if fine:
            for a, b in taken:
                if s < b and a < e:
                    twice.append((max(s, a), min(e, b)))
            taken.append((s, e))
        answer.append(1 if fine else 0)
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = [int(x) for x in data[1 : 2 * n + 1 : 2]]
    end = [int(x) for x in data[2 : 2 * n + 2 : 2]]
    for flag in accept_bookings(start, end):
        print("YES" if flag else "NO")


main()
