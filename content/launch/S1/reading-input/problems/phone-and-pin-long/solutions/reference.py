import sys


def main():
    data = sys.stdin.read().split()
    phone = int(data[0])                # viz: read-phone
    pin = int(data[1])                  # viz: read-pin
    print("Phone: " + str(phone))       # viz: print-phone
    print("PIN: " + str(pin))           # viz: print-pin


main()
