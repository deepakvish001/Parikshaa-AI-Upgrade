import sys


def main():
    data = sys.stdin.read().split()
    city = data[0]                  # viz: city
    pin = int(data[1])              # viz: pin
    print("City: " + city)          # viz: first
    print("PIN: " + str(pin))       # viz: second


main()
