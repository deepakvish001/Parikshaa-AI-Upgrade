import sys


def clean_label(label):
    return label.replace("#", "").replace(".", "").replace("_", "-")


def main():
    print(clean_label(sys.stdin.readline().strip()))


main()
