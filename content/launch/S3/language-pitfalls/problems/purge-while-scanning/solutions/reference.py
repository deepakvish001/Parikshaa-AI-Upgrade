import sys

kept = []


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    # 1 pass from left to right. A photo is compared with the photo just before it in the album
    # as it stands now, and that is the last photo we kept, so we build a new list instead of
    # deleting from the old one.
    gone = 0
    for i in range(n):
        x = int(data[2 + i])
        if x < t:
            gone += 1                                                          # viz: low
        elif kept and kept[-1] == x:
            gone += 1                                                          # viz: repeat
        else:
            kept.append(x)                                                     # viz: keep
    line2 = " ".join(map(str, kept)) if kept else "NONE"
    sys.stdout.write(f"{len(kept)}\n{line2}\n")


main()
