import sys


def joined_starts(strip, code):
    # Return the 1-based starts where all codes appear joined in some order.
    need = {}
    for w in code:
        need[w] = need.get(w, 0) + 1
    k, L = len(code), len(code[0])
    found = []
    for offset in range(L):
        have = {}
        left, inside = offset, 0
        for i in range(offset, len(strip) - L + 1, L):
            w = strip[i:i + L]
            if w not in need:
                have = {}
                inside = 0
                left = i + L
            else:
                have[w] = have.get(w, 0) + 1
                inside += 1
                while have[w] > need[w]:
                    have[strip[left:left + L]] -= 1
                    left += L
                    inside -= 1
                if inside == k:
                    found.append(left + 1)
            held = inside  # viz: piece
    found.sort()
    return found


def main():
    data = sys.stdin.read().split()
    found = joined_starts(data[0], data[3:])
    print(len(found))
    if found:
        print(*found)


main()
