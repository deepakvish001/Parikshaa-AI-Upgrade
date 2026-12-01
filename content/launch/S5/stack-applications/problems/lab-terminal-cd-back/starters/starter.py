import sys

# Keep the folders as frames of a linked stack: name[k] and parent[k], frame 0 is the root.
# A directory is the index of its top frame. Do not copy a whole path on every command.
name = [""]
parent = [0]
cur = 0
prev = 0


def change_dir(path):
    # Apply "cd path". path is "-", "/", or names, "." and ".." joined by '/', maybe with a leading '/'.
    # TODO: your code here
    pass


def print_dir():
    # Return the current directory as an absolute path, like "/" or "/home/ravi".
    # TODO: your code here
    return ""


def main():
    # read the input, solve, print
    pass


main()
