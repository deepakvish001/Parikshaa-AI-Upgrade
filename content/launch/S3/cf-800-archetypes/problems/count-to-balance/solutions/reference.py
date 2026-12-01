import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n = int(data[pos])
        s = data[pos + 1].decode()
        pos += 2
        # Only the counts matter: r caps are red, g caps are green.
        r = s.count("R")
        g = n - r                                                              # viz: count
        if n % 2 == 1:
            out.append("-1")                                                   # viz: odd
        else:
            out.append(str(abs(r - g) // 2))                                   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
