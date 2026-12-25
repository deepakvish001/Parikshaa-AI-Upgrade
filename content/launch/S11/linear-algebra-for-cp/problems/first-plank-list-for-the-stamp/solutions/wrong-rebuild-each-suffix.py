import sys


def first_plank_list(marks, target):
    basis = [0] * 30
    stamp = [0] * 30
    for i, v in enumerate(marks, 1):
        at = i
        while v:
            b = v.bit_length() - 1
            if stamp[b] < at:
                basis[b], v = v, basis[b]
                stamp[b], at = at, stamp[b]
                if not at:
                    break
            v ^= basis[b]  # viz: insert

    def reachable(x, after):
        while x:
            b = x.bit_length() - 1
            if stamp[b] <= after:
                return False
            x ^= basis[b]
        return True

    if not reachable(target, 0):
        return [-1]
    chosen = []
    rest = target
    for i, v in enumerate(marks, 1):
        if not rest:
            break
        small = {}
        for u in marks[i:]:
            while u:
                h = u.bit_length() - 1
                if h not in small:
                    small[h] = u
                    break
                u ^= small[h]
        x = rest ^ v
        while x and x.bit_length() - 1 in small:
            x ^= small[x.bit_length() - 1]
        if not x:
            chosen.append(i)
            rest ^= v
        now = rest  # viz: decide
    return chosen


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    answer = first_plank_list([int(x) for x in data[2:2 + n]], target)
    if answer == [-1]:
        print(-1)
    else:
        print(len(answer), *answer)


main()
