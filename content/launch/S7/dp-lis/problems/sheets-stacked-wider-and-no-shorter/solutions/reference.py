import sys


def tallest_stack(n, w, h):
    # Return the largest number of boards in one stack.
    from bisect import bisect_right

    boards = sorted(zip(w, h))
    ends = []
    i = 0
    while i < n:
        j = i
        found = []
        while j < n and boards[j][0] == boards[i][0]:
            found.append((bisect_right(ends, boards[j][1]), boards[j][1]))  # viz: measure
            j += 1
        for k, tall in found:
            if k == len(ends):
                ends.append(tall)
            elif tall < ends[k]:
                ends[k] = tall
        i = j
    return len(ends)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(tallest_stack(data[0], data[1::2], data[2::2]))


main()
