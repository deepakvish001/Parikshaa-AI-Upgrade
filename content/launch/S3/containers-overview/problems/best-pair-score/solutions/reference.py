import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # A tuple compares item by item, like pair in C++: (-score, name) is smallest for
    # the highest score, and among equal scores for the smallest name.
    best = (-int(data[2]), data[1].decode())
    best_name, best_score = best[1], -best[0]                  # viz: first
    for i in range(1, n):
        name, score = data[1 + 2 * i].decode(), int(data[2 + 2 * i])
        key = (-score, name)                                    # viz: read
        if key < best:
            best = key
            best_name, best_score = name, score                 # viz: take
    out.append(f"{best_name} {best_score}")                     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
