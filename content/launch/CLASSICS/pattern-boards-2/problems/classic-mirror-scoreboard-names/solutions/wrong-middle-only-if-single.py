import sys


def list_palindromes(s):
    # Return every different palindrome that uses all letters of s.
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    odd = [ch for ch in count if count[ch] == 1]
    if len(odd) > 1:
        return []
    middle = odd[0] if odd else ""
    left = {ch: count[ch] // 2 for ch in sorted(count)}
    size = len(s) // 2
    half = []
    found = []

    def fill():
        if len(half) == size:
            word = "".join(half)
            found.append(word + middle + word[::-1])
            return
        for ch in left:
            if left[ch]:
                left[ch] -= 1
                half.append(ch)  # viz: put
                fill()
                half.pop()
                left[ch] += 1

    fill()
    return found


def main():
    s = sys.stdin.read().strip()
    found = list_palindromes(s)
    print("\n".join(found) if found else "none")


main()
