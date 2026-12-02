import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2].decode()
    pat = "AJP"
    best = k
    # The endless line can sit 3 ways under the row: child i (0-based) faces pat[(i + o) % 3].
    for o in range(3):
        cnt = 0  # viz: phase
        for i in range(n):
            if s[i] != pat[(i + o) % 3]:
                cnt += 1  # child i comes into the group
            if i >= k and s[i - k] != pat[(i - k + o) % 3]:
                cnt -= 1  # child i - k leaves the group
            if i >= k - 1:
                # cnt = changes for children i - k + 1 .. i
                if cnt < best:  # viz: full
                    best = cnt  # viz: better
    sys.stdout.write(f"{best}\n")


main()
