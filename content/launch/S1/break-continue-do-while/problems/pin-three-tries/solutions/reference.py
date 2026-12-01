import sys


def main():
    data = sys.stdin.read().split()
    p = int(data[0])                         # viz: read
    tries = 0
    # Python has no do-while. "while True" runs the body at least once,
    # and the break at the end does the job of the check at the bottom.
    while True:
        tries += 1
        a = int(data[tries])                 # viz: try
        if a == p or tries == 3:
            break
    if a == p:                               # viz: decide
        print("OPEN", tries)
    else:
        print("BLOCKED")


main()
