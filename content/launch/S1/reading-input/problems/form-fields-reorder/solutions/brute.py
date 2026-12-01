# The literal way: take the whole input as one text and cut it at the newline characters by hand.
import sys

text = sys.stdin.read()
first = text.index("\n")
second = text.index("\n", first + 1)
city = text[:first]
pin = text[first + 1:second]
rest = text[second + 1:]
if "\n" in rest:
    name = rest[:rest.index("\n")]
else:
    name = rest
print(name + ", " + city + " - " + pin)
