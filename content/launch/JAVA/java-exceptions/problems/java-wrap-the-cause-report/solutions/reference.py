import sys


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        parts = lines[i].split()
        path = []
        result = "sent"
        for name, code in zip(parts[1::2], parts[2::2]):
            path.append(name)
            number = code.lstrip("-").isdigit()
            if not number or int(code) == 0:
                reason = "ArithmeticException" if number else "NumberFormatException"
                result = " > ".join(path) + " : " + reason
                break
        print(result)


main()
