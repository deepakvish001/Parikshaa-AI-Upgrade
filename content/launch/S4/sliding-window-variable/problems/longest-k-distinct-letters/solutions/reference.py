import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2].decode()
    # count[c] = how many times letter c is in the window s[left..right];
    # distinct = how many letters have count > 0.
    count = [0] * 26
    distinct = 0
    left = 0
    best = 0
    for right in range(n):
        c = ord(s[right]) - 97
        if count[c] == 0:
            distinct += 1
        count[c] += 1
        # Too many different letters: drop letters from the left until at most k remain.
        while distinct > k:
            d = ord(s[left]) - 97
            count[d] -= 1
            if count[d] == 0:  # the last copy of that letter left the window
                distinct -= 1
            left += 1  # viz: shrink
        if right - left + 1 > best:
            best = right - left + 1  # viz: better
    sys.stdout.write(f"{best}\n")


main()
