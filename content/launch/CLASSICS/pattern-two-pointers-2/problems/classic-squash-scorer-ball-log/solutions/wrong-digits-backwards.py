import sys


def squash(chars):
    # chars is a list of letters. Change it in place and return the new length.
    n = len(chars)
    write = 0
    read = 0
    while read < n:
        end = read
        while end < n and chars[end] == chars[read]:
            end += 1
        run = end - read
        chars[write] = chars[read]  # viz: put
        write += 1
        if run > 1:
            for digit in str(run)[::-1]:
                chars[write] = digit
                write += 1
        read = end
    return write


def main():
    chars = list(sys.stdin.read().split()[0])
    length = squash(chars)
    print(length)
    print("".join(chars[:length]))


main()
