import sys


def count_pairs(ring, strips):
    # Return the number of ordered pairs of different strips that work.
    mod, base = (1 << 61) - 1, 131542
    size = len(ring)
    fail = [0] * size
    k = 0
    for i in range(1, size):
        while k and ring[i] != ring[k]:
            k = fail[k - 1]
        if ring[i] == ring[k]:
            k += 1
        fail[i] = k
    period = size - fail[-1]
    if size % period:
        period = size
    count = {}
    lengths = set()
    for word in strips:
        h = 0
        for ch in word:
            h = (h * base + ord(ch)) % mod
        key = (len(word), h)
        count[key] = count.get(key, 0) + 1
        lengths.add(len(word))
    useful = [l for l in lengths if size - l in lengths]
    prefix = [0]
    power = [1]
    for ch in ring + ring:
        prefix.append((prefix[-1] * base + ord(ch)) % mod)
        power.append(power[-1] * base % mod)

    def piece(start, length):
        return (length, (prefix[start + length] - prefix[start] * power[length]) % mod)

    total = 0
    for turn in range(period):
        for l in useful:
            left = piece(turn, l)
            right = piece(turn + l, size - l)
            a = count.get(left, 0)
            total += a * count.get(right, 0)  # viz: cut
            if left == right:
                total -= a
    return total


def main():
    data = sys.stdin.read().split()
    ring, n = data[0], int(data[1])
    print(count_pairs(ring, data[2:2 + n]))


main()
