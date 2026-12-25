def main():
    q = int(input())
    for _ in range(q):
        name, grade = input().split()
        print("Person " + name)
        print("Student of class " + grade)
        print("Welcome " + name)


main()
