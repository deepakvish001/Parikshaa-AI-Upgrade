import sys


class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age


def oldest_and_youngest(people):
    # Two running bests in one loop. Strict > and < keep the first person on a tie.
    old = 0
    young = 0
    for i in range(1, len(people)):
        age = people[i].age  # viz: look
        if age > people[old].age:
            old = i  # viz: older
        if age < people[young].age:
            young = i  # viz: younger
    return old, young


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    people = []
    for k in range(n):
        people.append(Person(data[1 + 2 * k], int(data[2 + 2 * k])))
    old, young = oldest_and_youngest(people)
    sys.stdout.write(people[old].name + "\n" + people[young].name + "\n")


main()
