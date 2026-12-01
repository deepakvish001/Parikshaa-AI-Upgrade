import sys


def main():
    data = sys.stdin.read().split()                    # pieces: the ticket, then the name
    ticket = int(data[0])                              # viz: read-ticket
    name = data[1]                                     # viz: read-name
    line = name + " holds ticket " + str(ticket)       # viz: build
    print(line)                                        # viz: print


main()
