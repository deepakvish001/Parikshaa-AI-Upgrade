## Problem

**Collect the parts of an email in any order and make the email in one checked step.**

```text
Input               Output
6                   to asha meena cc ravi subject exam body bring-pens
subject a exam
to a asha
cc a ravi
line a bring-pens
to a meena
build a
```

Subject, receivers, copy and line arrive mixed. The builder puts each into its own field, so the order of the calls does not matter, only the order of the two receivers does.

## Understand The Problem

- The builder is the unfinished email, `Email` is the finished one. Nobody ever holds a half-made `Email`.
- Each collecting method returns the builder, so a chain reads like a sentence.
- Each builder has its own lists, because several drafts are open at once.

> **Note:** This is the builder pattern in its smallest form.

## Coming Up With The Solution

### Example 1: a note to the hostel office

Take one draft. `line("leak")` is kept, and `build()` refuses because nobody receives it. `to("warden")` is added, and `build()` gives an email to warden with the subject `no-subject` and the body leak.

**Why this example?** The refusal in the middle shows that the builder must keep what it has.

### Brute force

Call `Email(to, cc, subject, lines)` everywhere. Each caller then keeps four variables, remembers the default subject and repeats the check. One of them will forget it.

### Optimal

Give the builder two lists of names, a list of lines and a subject that starts as `no-subject`. The four small methods only store. `build()` first checks the receivers, then passes everything to the constructor. Since it only reads, it can be called again after a success or after a refusal.

```text
   program
      |  to, cc, subject, line   (each returns the builder)
      v
  EmailBuilder -------- build() --------> Email
  to[], cc[], lines[]      |              show()
  subject                  |
                           +--> refused when to[] is empty
```

## Writing The Solution

Make one `EmailBuilder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) for a build and the extra space is O(p).

Common mistake: Putting the lists on the class instead of in the object. With one draft all looks right. With two, the second email also goes to the receivers of the first.

**Collect freely, check once, and hand out only finished objects.**
