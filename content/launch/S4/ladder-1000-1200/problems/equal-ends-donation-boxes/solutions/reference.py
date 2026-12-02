import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # front = boxes the front team has taken (from box 1), back = boxes the back team has taken
    # (from box n). Both totals only grow, so we always feed the team that is behind.
    front, back = 0, 0
    fsum, bsum = 0, 0
    best = 0
    while True:
        if fsum == bsum:
            best = fsum  # viz: fair
        if front + back == n:  # every box is taken: the teams have met
            break
        if fsum <= bsum:
            fsum += a[front]
            front += 1  # viz: front
        else:
            back += 1
            bsum += a[n - back]  # viz: back
    sys.stdout.write(f"{best}\n")


main()
