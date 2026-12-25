import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    rest = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    runs, total = 0, 0
    while rest:
        first = min(rest)
        rest.remove(first)
        start, end = first
        again = True
        while again:
            again = False
            for job in rest:
                if job[0] <= end + (end - start) // q:
                    rest.remove(job)
                    end = max(end, job[1])
                    again = True
                    break
        runs += 1
        total += end - start + (end - start) // q
    print(runs, total)


main()
