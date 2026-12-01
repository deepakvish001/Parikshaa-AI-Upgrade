import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # The set answers "is room r taken by anyone?" in O(1) on average.
    have = set(a)
    count = 0
    alone = 0  # students whose next room is empty; count + alone = n at the end
    # Loop over the list, not the set: every student counts, so repeated rooms count again.
    for i in range(n):
        x = a[i]
        if x + 1 in have:
            count += 1  # viz: yes
        else:
            alone += 1  # viz: no
    sys.stdout.write(f"{count}\n")


main()
