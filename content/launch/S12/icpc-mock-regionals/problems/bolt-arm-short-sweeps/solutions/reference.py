import sys


def fewest_sweeps(a, L):
    # Return the fewest sweeps of length at most L that give plate i exactly a[i] bolts.
    open_sweeps = [[0, 0] for _ in range(len(a))]
    head = tail = 0
    active = total = 0
    for i, need in enumerate(a):
        while head < tail and open_sweeps[head][0] <= i - L:
            active -= open_sweeps[head][1]  # viz: expire
            head += 1
        while active > need:
            cut = min(active - need, open_sweeps[head][1])
            open_sweeps[head][1] -= cut  # viz: stop
            active -= cut
            if open_sweeps[head][1] == 0:
                head += 1
        if need > active:
            open_sweeps[tail] = [i, need - active]  # viz: start
            tail += 1
            total += need - active
            active = need
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_sweeps(data[2:], data[1]))


main()
