import sys

# Bug: correct, but it walks through every ticket number from l to r. A print run
# can hold 10^18 tickets; at about 10^7 numbers per second that is thousands of
# years, so it runs out of time on any large range.


def main():
    data = sys.stdin.buffer.read().split()
    q, k, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    pos = 4
    out = []
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        sealed = 0
        kept = 0
        for x in range(l, r + 1):
            if x % k == 0:
                sealed += 1
            if x % a != 0 and x % b != 0:
                kept += 1
        out.append(f"{sealed} {kept}")
    sys.stdout.write("\n".join(out) + "\n")


main()
