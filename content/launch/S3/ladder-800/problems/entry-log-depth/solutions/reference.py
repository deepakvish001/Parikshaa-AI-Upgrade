import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        s = data[pos + 1].decode()
        pos += 2
        # cur = change since the shift began; low and high start at 0, the moment before any event.
        cur = 0
        low = 0
        high = 0
        for ch in s:
            cur += 1 if ch == "+" else -1
            if cur < low:
                low = cur                                                      # viz: low
            if cur > high:
                high = cur                                                     # viz: high
        start = -low                    # the fewest people inside at the start
        out.append(f"{start} {start + high}")                                  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
