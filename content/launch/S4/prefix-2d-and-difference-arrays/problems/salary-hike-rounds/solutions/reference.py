import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]  # worker i's starting pay is a[i - 1]
    # d[i] is how much the total raise changes from worker i - 1 to worker i. n + 2 boxes.
    d = [0] * (n + 2)
    pos = 2 + n
    for _ in range(q):
        l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        d[l] += x
        d[r + 1] -= x  # viz: add
    # run is the total raise of worker i; the final pay is the starting pay plus run.
    best, who = None, 0
    run = 0
    for i in range(1, n + 1):
        run += d[i]
        pay = a[i - 1] + run  # viz: pay
        if best is None or pay > best:  # strictly larger: on a tie the smaller index stays
            best = pay
            who = i  # viz: better
    sys.stdout.write(f"{best} {who}\n")


main()
