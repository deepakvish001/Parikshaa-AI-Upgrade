import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        m = int(data[1 + k])
        # Every submask keeps only bits of m: there are 2^popcount(m) of them.
        out.append(str(1 << bin(m).count("1")))
        subs = []
        s = m  # viz: start
        while True:
            subs.append(s)
            if s == 0:
                break  # 0, the empty pack, is the last submask: stop only after printing it
            prev = s
            s = (prev - 1) & m  # viz: step
        out.append(" ".join(map(str, subs)))
    sys.stdout.write("\n".join(out) + "\n")


main()
