import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Giving 1 star to everyone except child j changes the gaps exactly like taking
    # 1 star away from child j. So every child must come down to the smallest count:
    # days = total - n * low, and the final count is low + days.
    total = 0
    low = int(data[1])
    for i in range(1, n + 1):
        x = int(data[i])
        if x < low:
            low = x
        total += x                                                             # viz: scan
    days = total - n * low
    final = low + days
    out.append(f"{days} {final}")                                              # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
