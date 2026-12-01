import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n = int(data[pos])
        s = list(data[pos + 1].decode())
        pos += 2
        # Count the blocks of equal neighbours in the straight string first.
        runs = 1
        for i in range(1, n):
            if s[i] != s[i - 1]:
                runs += 1                                                      # viz: run
        # In the circle the last block touches the first: same colour means 1 block, not 2.
        # Never merge when the whole garland is 1 block (runs = 1).
        if runs > 1 and s[0] == s[n - 1]:
            runs -= 1                                                          # viz: wrap
        out.append(str(n - runs))                                              # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
