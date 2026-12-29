M = 1000000007
q = int(input())
size = int(input())
block, district = [0] * size, [0] * size


def root(kilos, low, high):
    if high - low == 1:
        return (7919 * low + 104729 * kilos[low] + 13) % M
    mid = (low + high) // 2
    return (31337 * root(kilos, low, mid) + 65537 * root(kilos, mid, high) + 101) % M


def below(low, high):
    """How many hashes are asked for inside a range that is known to differ."""
    if high - low == 1:
        return 0
    mid = (low + high) // 2
    if block[low:mid] == district[low:mid]:
        return 1 + below(mid, high)
    more = 0 if block[mid:high] == district[mid:high] else below(mid, high)
    return 2 + below(low, mid) + more


for _ in range(q - 1):
    w = input().split()
    if w[0] in ("both", "block"):
        block[int(w[1])] = int(w[2])
    if w[0] in ("both", "district"):
        district[int(w[1])] = int(w[2])
    if w[0] == "fix":
        district[int(w[1])] = block[int(w[1])]
    if w[0] == "roots":
        print(root(block, 0, size), root(district, 0, size))
    if w[0] == "compare":
        wrong = [str(c) for c in range(size) if block[c] != district[c]]
        print("cards", " ".join(wrong) or "-")
        print("asked", 1 + (below(0, size) if wrong else 0))
