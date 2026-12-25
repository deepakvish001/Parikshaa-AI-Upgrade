def z_array(s):
    z = [0] * len(s)
    left = right = 0
    for i in range(1, len(s)):
        length = min(right - i, z[i - left]) if i < right else 0
        while i + length < len(s) and s[length] == s[i + length]:
            length += 1
        z[i] = length
        if i + length > right:
            left, right = i, i + length
    return z


def near_matches(text, word):
    # TODO: your code here
    return 0, -1


def main():
    # read the input, solve, print
    pass


main()
