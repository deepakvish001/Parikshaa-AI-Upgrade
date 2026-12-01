import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# Any valid answer is accepted: YES with 4 different indices i < j, k < l and a_i + a_j = a_k + a_l,
# when such indices exist (the expected output says YES), or exactly NO when they do not.


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        n = int(data[0])
        a = [int(x) for x in data[1:1 + n]]
        want = open(sys.argv[2]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:  # a broken input or expected file is the checker's own problem
        reject(f"cannot read the files: {e}")
    if not want or want[0] not in ("YES", "NO"):
        reject("the expected output is neither YES nor NO")
    if want[0] == "NO":
        if got != ["NO"]:
            reject("no 2 disjoint pairs with equal sums exist, the answer is NO")
        sys.exit(0)
    if len(got) != 5 or got[0] != "YES":
        reject("expected YES and 4 indices")
    try:
        i, j, k, l = (int(x) for x in got[1:])
    except ValueError:
        reject("the 4 indices are not integers")
    if not all(1 <= x <= n for x in (i, j, k, l)):
        reject("an index is outside 1..n")
    if not (i < j and k < l):
        reject("each pair must be printed as i < j and k < l")
    if len({i, j, k, l}) != 4:
        reject("the 2 pairs share an index")
    if a[i - 1] + a[j - 1] != a[k - 1] + a[l - 1]:
        reject("the 2 pairs have different sums")
    sys.exit(0)


main()
