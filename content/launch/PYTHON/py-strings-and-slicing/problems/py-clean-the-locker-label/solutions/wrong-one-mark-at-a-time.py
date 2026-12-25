import sys


def clean_label(label):
    return label.strip("#").strip(".").replace("_", "-")


def main():
    print(clean_label(sys.stdin.readline().strip()))


main()
