import sys


def make_pretty(s):
    # Keep the first bulb of every run of one colour; every other bulb of the run is removed.
    removed = 0
    kept = []
    for i in range(len(s)):
        if i > 0 and s[i] == s[i - 1]:
            removed += 1  # viz: remove
        else:
            kept.append(s[i])  # viz: keep
    return removed, "".join(kept)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        s = data[k].decode()
        removed, left = make_pretty(s)
        out.append(f"{removed} {left}")
    sys.stdout.write("\n".join(out) + "\n")


main()
