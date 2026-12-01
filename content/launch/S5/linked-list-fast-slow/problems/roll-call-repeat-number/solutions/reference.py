import sys


def find_repeat(a, n):
    # a[1..n+1] holds roll numbers in 1..n. Read slip i as an arrow i -> a[i].
    # No slip holds n + 1, so slip n + 1 is never pointed to: start there.
    slow = n + 1
    fast = n + 1
    # Phase 1: slow follows 1 arrow, fast follows 2, until they stand on the same slip.
    while True:
        slow = a[slow]
        fast = a[a[fast]]  # viz: move
        if slow == fast:
            break
    # Phase 2: slow goes back to slip n + 1; both follow 1 arrow. They meet where the loop begins.
    slow = n + 1
    while slow != fast:
        slow = a[slow]
        fast = a[fast]  # viz: walk
    # The loop begins at a slip number that two different slips point to: the repeated roll number.
    return slow  # viz: found


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        a = [0] * (n + 2)
        for i in range(1, n + 2):
            a[i] = int(data[pos + i - 1])
        pos += n + 1
        out.append(str(find_repeat(a, n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
