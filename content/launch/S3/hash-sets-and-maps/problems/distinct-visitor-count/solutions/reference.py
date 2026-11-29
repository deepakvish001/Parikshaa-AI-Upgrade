import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # A set keeps each id once, however many times it is added. Its size at the end
    # is the number of different ids.
    seen = set()
    repeats = 0
    for i in range(1, n + 1):
        v = int(data[i])
        if v in seen:
            repeats += 1                                          # viz: again
        else:
            seen.add(v)                                           # viz: new
    answer = len(seen)                                            # viz: answer
    out.append(str(answer))
    sys.stdout.write("\n".join(out) + "\n")


main()
