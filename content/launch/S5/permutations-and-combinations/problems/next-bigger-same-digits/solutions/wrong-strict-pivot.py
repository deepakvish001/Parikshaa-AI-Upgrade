# Wrong: looks for the pivot with > instead of >=, so two equal digits are taken as a rise
# and the swap digit search runs past them.
def nxt(n):
    d = list(str(n))
    p = len(d) - 2
    while p >= 0 and d[p] > d[p + 1]:
        p -= 1
    if p < 0:
        return -1
    q = len(d) - 1
    while q > p and d[q] <= d[p]:
        q -= 1
    d[p], d[q] = d[q], d[p]
    d[p + 1:] = d[p + 1:][::-1]
    return int("".join(d))


for _ in range(int(input())):
    print(nxt(int(input())))
