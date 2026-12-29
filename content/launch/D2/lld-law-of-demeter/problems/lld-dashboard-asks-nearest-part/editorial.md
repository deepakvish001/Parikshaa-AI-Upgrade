## Problem

**Let the dashboard ask one object for three numbers, whatever lies behind it.**

```text
Input               Output
10                  yes
member isha         web 2 open 8 h day 20
task k1 isha 5 12   unknown
task k2 isha 3 20   web
team web            no
add web isha
watch web
line web
line app
busiest
watch web
```

`web` asks Isha, and Isha asks her tasks: 2 open, 8 hours, day 20. `app` is unknown, and `web` cannot be watched twice.

## Understand The Problem

- A task, a member, a team, a project and a vendor are all asked the same three questions.
- A finished task answers 0 for its day as well, so nobody else has to check.
- The reserve is a rule of the project, so `line` and `busiest` both see it.

> **Note:** The walk still happens, but each object takes only one step of it. Such a tree of equal parts is called a composite.

## Coming Up With The Solution

### Example 1: a school fair

Project with reserve 2, one team, one member with tasks of 3 hours (day 5) and 4 hours (day 9). It has 9 hours, day 9. After 4 hours on the second task: 3 + 2 = 5 hours, day 5.

**Why this example?** Hours and day change together, and only the task itself was touched.

### Brute force

Nest four loops in the dashboard. It must know every list of every class, and a vendor, a member put straight into a project or a watched team is missed.

### Optimal

Write the three questions once in `Group`, for any `Part`. `Member` and `Team` add nothing, `Project` changes only the hours. The dashboard keeps names and parts, and asks at the moment of the question.

```text
  Dashboard ---- asks ----> «interface» Part
  watch, line, busiest      openTasks, hoursLeft, lastDay
                              ^        ^        ^
                              |        |        |
                             Task    Group    Vendor
                             work    add      (the program's)
                                       ^  0..* parts: any Part
                                       |
                            Member   Team   Project
                                            reserve
```

## Writing The Solution

Make one `Dashboard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) for a question over t tasks and the extra space is O(t).

Common mistake: Adding up the numbers in `add` to answer faster. A member gets tasks later and works on them, and the stored total knows nothing of it.

**Ask for the summary, not for the things you would count.**
