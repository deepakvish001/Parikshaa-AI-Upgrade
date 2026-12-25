import sys


def main():
    data = sys.stdin.read().split()
    q, limit = int(data[0]), int(data[1])
    out = []
    for t in range(1, q + 1):
        minutes = int(data[2 * t])
        how = data[2 * t + 1]
        if minutes > limit:
            result = "pack up"
        elif how == "ok":
            result = "print take %d" % t
        elif how == "blur":
            result = "retake: blur on take %d" % t
        else:
            result = "shut: power cut at take %d" % t
        out.append("on roll off -> " + result)
    print("\n".join(out))


main()
