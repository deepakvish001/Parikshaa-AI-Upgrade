import sys


class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age


def oldest_and_youngest(people):
    # Return two indexes: (index of the oldest person, index of the youngest person).
    # On a tie, use the first such person.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    people = []
    for k in range(n):
        people.append(Person(data[1 + 2 * k], int(data[2 + 2 * k])))
    old, young = oldest_and_youngest(people)
    sys.stdout.write(people[old].name + "\n" + people[young].name + "\n")


main()
