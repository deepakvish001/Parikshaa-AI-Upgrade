import sys

out = []


def next_perm(a):
    # Python has no next_permutation, so we write it: the same 4 steps as C++.
    # 1. find the last i with a[i] < a[i + 1]; if there is none, a is the last arrangement.
    # 2. find the last j with a[j] > a[i].  3. swap them.  4. reverse everything after i.
    n = len(a)
    i = n - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i < 0:
        return False
    j = n - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
    a[i + 1:] = a[i + 1:][::-1]
    return True


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    # Sort first: the walk must start at the smallest arrangement to see all of them.
    a = sorted(int(x) for x in data[2:2 + n])                                  # viz: start
    count = 0
    best = None
    while True:
        ok = True
        for i in range(n - 1):
            if abs(a[i] - a[i + 1]) < d:
                ok = False
                break                                                          # viz: bad
        if ok:
            count += 1                                                         # viz: good
            if best is None:
                best = a[:]                                                    # viz: first
        if not next_perm(a):
            break
    line = " ".join(map(str, best)) if best is not None else "NONE"
    out.append(str(count))
    out.append(line)                                                           # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
