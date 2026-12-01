import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = data[1]
    # bal = boys minus girls in s[0..i]. A group s[l..r] is even exactly when the balance after
    # r equals the balance before l. first[b] = the first index where the balance was b;
    # the empty start, before index 0, has balance 0 at index -1.
    first = {0: -1}
    bal = 0
    best = 0
    start = 0
    for i in range(n):
        if s[i] == "B":
            bal += 1
        else:
            bal -= 1
        if bal in first:
            length = i - first[bal]  # viz: seen
            # strictly longer only: on a tie the earlier group (found first) stays
            if length > best:
                best = length
                start = first[bal] + 2  # viz: better
        else:
            first[bal] = i  # viz: new
    sys.stdout.write(f"{best} {start}\n")


main()
