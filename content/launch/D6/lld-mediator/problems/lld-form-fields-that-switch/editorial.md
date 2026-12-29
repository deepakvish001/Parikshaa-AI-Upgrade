## Problem

**Let fields switch each other although each field knows only its mediator.**

```text
Input                    Output
8                        yes
field country            yes
field state              yes
is state country india   country=- state=off
show                     no
set state goa            yes
set country india        yes
set state goa            country=india state=goa
show
```

country is empty, so the rule switches state off, and it refuses `goa`. After `india` the form switches it on.

## Understand The Problem

- A field answers for itself: value, on or off, and one report when the value is another one.
- The form answers for everything between fields. A rule is an object with one question, so the program can bring kinds you have not seen.
- The report comes last, because the form looks at the field while it is told.

> **Note:** This is a mediator that listens: the colleagues report, it decides.

## Coming Up With The Solution

### Example 1: a hostel's leave form

guardian needs reason, phone needs guardian. All are filled. reason is cleared and reports. The form switches guardian off; its value goes, so guardian reports too. The form switches phone off. Nobody wrote a line about "reason and phone".

**Why this example?** The chain comes from two small rules and one honest report.

### Brute force

Let country hold the state field and switch it. It works for this form, but country now cannot be used in a form without a state, and with ten fields the rules are spread over ten classes.

### Optimal

All links (target, source, rule) lie in the form. On a report it asks all the rules of each target of that source and calls `setEnabled`. Because a source always stands before its target, a change only travels forward and ends.

```text
  «interface»            tells            «interface»
   Mediator  <-------------------- Field     Rule
  changed(name)            name, value,    allows(value)
      ^                    enabled,          ^   ^   ^
      |                    setValue,         |   |   |
     Form ---- 0..* -----> setEnabled       Is IsNot Filled
  addField, field, addRule                  (the program's)
      |
      +--- 0..* (target, source, Rule)
```

## Writing The Solution

Make one `Form`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r²) for a change at worst and the extra space is O(f + r).

Common mistake: Emptying a field that goes off without a report. The value is gone, but nobody hears of it, and the fields behind it stay on with old answers.

**Let each object report its own change, and keep the rules between objects in one place.**
