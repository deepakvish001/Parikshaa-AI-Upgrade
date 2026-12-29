## Problem

**Move the marking into the questions, and keep facts in the quiz in place of totals.**

```text
Input                 Output
9                     yes
add q1 1 one 4 b      yes
add q2 2 many 6 acd   yes
answer asha q1 b      yes
answer asha q2 ca     yes
answer ravi q1 a      yes
answer ravi q2 abc    8
score asha            -3
score ravi            asha ravi
ranking
```

`asha` gets 4 and 6 × 2 / 3 = 4, together 8. `ravi` has two answers that earn 0, so he pays both penalties, 1 and 2.

## Understand The Problem

- The old `Quiz` knows how every kind is marked, so every new kind opens it again.
- The penalty belongs to the place of a question in this quiz. A question only says what an answer earns.
- A running total is a result. When the key changes, the result is out of date.

> **Note:** Store what happened. Work out what it means when somebody asks.

## Coming Up With The Solution

### Example 1: a class test with one wrong key

Question 7 is worth 5 with a penalty of 2, and its key says `b`. Three students write `c`, so each has −2. The teacher corrects the key to `c`. Nothing stored is touched, and each score reads 5.

**Why this example?** The texts were still there, so the new key could mark them.

### Brute force

Keep the totals, and on a correction walk over all students, take the old points off and add the new. `clear` needs the same care, and one forgotten place spoils the ranking.

### Optimal

Each kind is a class with `pointsFor`. `Quiz` stores texts and has one small method that turns 0 points into the penalty. `score` adds, `ranking` sorts, and nothing has to be kept in step.

```text
   Quiz ------------------------> «interface» Question
   questions: id -> question,         pointsFor(text)
              penalty                  ^   ^   ^   ^
   answers: student -> id -> text      |   |   |   |
   score, ranking (worked out)         |   |   |   LengthAnswer
                                       |   |   |   (the program's)
                               OneChoice   |   ManyChoice
                                      NumberAnswer
```

## Writing The Solution

Make one `Quiz`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(answers of the student) for a score and the extra space is O(answers).

Common mistake: Marking an answer at the moment it is given. All samples without a correction pass, and then the first `replaceQuestion` leaves old points behind.

**Keep the facts, and let the numbers follow from them.**
