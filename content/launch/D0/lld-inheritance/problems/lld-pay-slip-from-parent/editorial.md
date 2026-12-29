## Problem

**Let every kind of employee add its part to the pay without repeating the parent's rules.**

```text
Input                 Output
7                     3000 + 600 = 3600
employee asha 3000    6000 1200 1500
slip asha             2800 560
manager ravi 6000 3   3360
parts ravi
leave asha 2
parts asha
pay asha
```

Asha's slip is 3000 and 600. Ravi's list is an employee's list with 1500 at the end. After two leave days Asha has 2800 and 560.

## Understand The Problem

- The rule about leave belongs to `Employee`; no child should know it.
- `pay` and `slip` are never replaced by a child.
- The list that `parts` returns belongs to the caller.

> **Note:** Calling the parent's version of the same method is written `super().parts()`, `super.parts()` or `Employee::parts()`.

## Coming Up With The Solution

### Example 1: a director with a basic of 3000 and a team of 1

`pay()` stands in `Employee` and calls `parts()` of the object. `Director` asks `Manager`, `Manager` asks `Employee`. The answer grows on the way back: 3000 600, then 500, then 5000. The sum is 9100.

**Why this example?** Each class added one number and knew nothing of the others.

### Brute force

Let each class work out everything alone. The day the house part becomes 25 %, three classes must change, and a manager's leave is easily forgotten.

### Optimal

`Employee` makes the first two parts. A child calls that method and adds its own number. `pay` and `slip` read `parts()` of the object, so they are right for every child, also for one written later by somebody else.

```text
                 Employee
          takeLeave, parts
          pay, slip (both read parts)
            ^                ^
            |                |
         Manager         Salesperson
   parts: parent's + team  parts: parent's + sales
            ^
            |
         Director (the program's)
   parts: manager's + car
```

## Writing The Solution

Make one `Employee`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for an employee.

Common mistake: Copying the parent's formula into the child. It is right today, and wrong as soon as the parent learns something new, such as leave.

**When a child does what the parent does and a bit more, call the parent and add the bit.**
