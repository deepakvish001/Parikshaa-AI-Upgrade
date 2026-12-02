import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        # What stays is a tail a[k..n-1]. Walk from the end; the tail can grow until a song repeats.
        kept = set()
        cut = 0  # songs to remove from the front
        i = n - 1
        while i >= 0:
            song = int(a[i])
            if song in kept:
                cut = i + 1  # a[i] is already in the tail, so a[0..i] must go: i + 1 songs
                break
            kept.add(song)  # viz: scan
            i -= 1
        out.append(str(cut))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
