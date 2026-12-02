import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for case in range(t):
        s = data[1 + case].decode()
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        # Largest counts first. Each colour takes the biggest count <= its own that no colour holds yet.
        counts = sorted((c for c in cnt if c > 0), reverse=True)
        used = set()
        removed = 0
        for c in counts:
            keep = c
            while keep > 0 and keep in used:
                keep -= 1
            removed += c - keep
            if keep > 0:
                used.add(keep)  # 0 kites means the colour leaves the display, so 0 may repeat
            shown = len(used)  # viz: keep
        out.append(str(removed))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
