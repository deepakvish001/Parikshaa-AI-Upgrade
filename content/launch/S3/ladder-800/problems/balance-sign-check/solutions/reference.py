import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, m, r = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        bal = 0
        lucky = 0
        for i in range(n):
            bal += int(data[pos + i])
            # Python's % already gives a remainder from 0 to m - 1, also for a negative bal.
            rem = bal % m                                                      # viz: day
            if rem == r:
                lucky += 1
        pos += n
        out.append(str(lucky))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
