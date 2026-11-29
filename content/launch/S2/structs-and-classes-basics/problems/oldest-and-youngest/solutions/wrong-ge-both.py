import sys


class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age


# Wrong: both indexes start at 0, but the tests are >= and <=, so on a tie
# each index moves on to the LAST person with that age instead of keeping the first.
def oldest_and_youngest(people):
    old = 0
    young = 0
    for i in range(1, len(people)):
        if people[i].age >= people[old].age:
            old = i
        if people[i].age <= people[young].age:
            young = i
    return old, young


data = sys.stdin.read().split()
n = int(data[0])
people = [Person(data[1 + 2 * k], int(data[2 + 2 * k])) for k in range(n)]
old, young = oldest_and_youngest(people)
print(people[old].name)
print(people[young].name)
