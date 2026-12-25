import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, gap = data[0], data[1]
    jobs = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(n)]
    jobs.sort(key=lambda job: job[1])
    total = []
    for i, (s, e, p, w) in enumerate(jobs):
        best = 0
        for j in range(i):
            need = 0 if jobs[j][3] == w else gap
            if jobs[j][1] + need <= s and total[j] > best:
                best = total[j]
        total.append(best + p)
    print(max(total))


main()
