## Problem

**How do you build a record that holds two dates and find completed years from it?**

```text
Input                  Output
2                      1 6
1 10 1 2015 5 6 2021   2 6
2 3 4 2016 7 7 2022    2
```

For roll 1 the birthday in January had passed by June 2021, so the age is 2021 - 2015 = 6. Roll 2 is also 6, and its birth date is later, so it is the youngest.

## Understand The Problem

- `birth` and `joined` are structs inside a struct, so a year is written `s.birth.year`.
- A year counts only when the birthday of that year has come.

> **Note:** the youngest child is found from the birth dates, not from the ages.

## Coming Up With The Solution

### Example 1: one day early

A child born on 14 7 2016 joins on 13 7 2022. The years differ by 6. The joining month equals the birth month, and 13 is before 14, so the sixth birthday is still a day away. The age is 5.

**Why this example?** the month alone would not show that the birthday is missing.

### Brute force

Start from the birth date and count birthdays one year at a time until the next one is after the joining date. It is right but loops over every year.

### Optimal

Declare `Date` first, then `Student` with two members of that type. For the age, subtract the years and take one away when the joining month is smaller, or the months match and the joining day is smaller. This also places a child born on 29 February on 1 March in other years, because 28 February comes before 29 February. To compare two dates, decide by year; if the years match, by month; then by day. The program passes `s.birth` as a whole `Date`.

## Writing The Solution

Read the input, call `age_at_joining`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: comparing days when the years or months already decided the order, which calls 1 1 2014 earlier than 30 12 2013.

**Nest the small struct inside the big one, and compare dates from the largest part down.**
