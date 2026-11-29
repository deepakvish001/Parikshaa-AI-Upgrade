import sys

out = []


def most_frequent(items):
    """Works for any items that can be sorted and compared with ==."""
    items.sort()   # viz: sort
    best, best_count = items[0], 0
    i = 0
    while i < len(items):
        j = i
        while j < len(items) and items[j] == items[i]:
            j += 1
        value, count = items[i], j - i   # viz: run
        if count > best_count:
            best, best_count = value, count   # viz: best
        i = j
    return best, best_count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    values = [int(data[1 + i]) for i in range(n)]
    best, best_count = most_frequent(values)
    out.append(f"{best} {best_count}")
    sys.stdout.write("\n".join(out) + "\n")


main()
