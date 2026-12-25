import sys


def block(size, start, end, best):
    if start == size:
        return "1" * size
    text = "1" * start + "0"
    if best > max(start, end):
        text += "1" * best + "0"
    return text + "0" * (size - end - len(text)) + "1" * end


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    log = "".join(block(*data[i:i + 4]) for i in range(1, len(data), 4))
    print(max(len(run) for run in log.split("0")))


main()
