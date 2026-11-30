import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    bal = 0
    best, best_day = 0, 0
    for i in range(1, n + 1):
        x = int(data[i])
        bal += x
        out.append(str(bal))                                                   # viz: day
        # best_day == 0 means "no day seen yet": the best is a real balance, never the starting 0.
        if best_day == 0 or bal > best:
            best, best_day = bal, i                                            # viz: best
    out.append(f"{best} {best_day}")                                           # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
