## Problem

**Keep a one to many link true and never break the limit.**

```text
Input              Output
7                  ok
doctor rao 2       ok
accept rao amit    same
move bela rao      full
accept rao amit    amit bela
accept rao chand   -
patients rao
whose chand
```

Two places are filled. `amit` is already there, so the word is `same` and not `full`. `chand` gets `full`, and his doctor stays empty.

## Understand The Problem

- The doctor has a list and a limit, the patient has one field.
- A refused call must leave every object as it was, also the old doctor.
- The way in may be `accept`, `moveTo` or `handOver`: the limit holds for all three.

> **Note:** The limit is a rule of the doctor, so only the doctor checks it.

## Coming Up With The Solution

### Example 1: two hostel tables with places for lunch

Table 1 has Om, Pia and Raj, table 2 has one place free. Table 1 hands over. Om goes, table 2 is full, Pia and Raj are refused and keep their seats in the same order. The answer is 1.

**Why this example?** It shows both sides of a handover: who goes is removed here, who is refused has not moved at all.

### Brute force

Let each caller compare the size with the limit before adding. It works in one place and is forgotten in the second, and the two lists drift apart.

### Optimal

`accept` checks `same`, then `full`, and only then ends the old link and makes the new one. `moveTo` passes the question on to `accept`, `leave` to `release`, and `handOver` calls `accept` for each patient in a copy of the list. So there is one method that makes links and one that ends them.

```text
   Doctor  <------------------->  Patient
   name()         0..1    0..limit   name()
   patients()                        doctor()
   accept(patient)   <--- asks ---   moveTo(doctor)
   release(patient)  <--- asks ---   leave()
   handOver(other)
```

## Writing The Solution

Make one `Doctor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a call, k patients of a doctor and the extra space is O(k).

Common mistake: Calling `patient.leave()` first and checking the limit after it. When the new doctor is full, the patient has lost the old one as well.

**First ask whether it may happen, then change things, and do it in one place.**
