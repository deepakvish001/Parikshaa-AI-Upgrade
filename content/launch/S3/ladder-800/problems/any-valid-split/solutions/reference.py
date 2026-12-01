import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n, d = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        total = n * (n + 1) // 2
        left = []
        # left - right = d and left + right = total, so left = (total + d) / 2:
        # it must be a whole number, and d cannot be more than the total.
        if d > total or (total + d) % 2 != 0:
            res = "-1"                                                         # viz: none
        else:
            need = (total + d) // 2
            rest = need
            for w in range(n, 0, -1):
                if w <= rest:
                    left.append(w)
                    rest -= w                                                  # viz: take
            res = str(len(left)) + "\n" + " ".join(map(str, left))            # viz: answer
        out.append(res)
    sys.stdout.write("\n".join(out) + "\n")


main()
