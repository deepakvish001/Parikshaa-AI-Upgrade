## Problem

**Build parcels whose parent part is checked and numbered before the child looks at its own value.**

```text
Input         Output
5             1 120
plain 3       2 140
fragile 2 4   refused layers
fragile 2 1   4 90
cold 1 10     refused weight
plain 31
```

Number 3 is taken by the parent part of the third parcel. The child then refuses it, and the next parcel gets 4.

## Understand The Problem

- The weight rule stands once, in `Parcel`.
- A number is taken only after the weight is right.
- A refused parcel never exists: the constructor throws and nobody gets the object.

> **Note:** Java, C++ and JavaScript run the parent's constructor before the child's fields can be used. In Python you write that call yourself, as the first line.

## Coming Up With The Solution

### Example 1: `gift 5 1 0` at a new desk

`GiftParcel` calls `FragileParcel`, which calls `Parcel`. The weight 5 is right and number 1 is taken. Back in `FragileParcel`, 1 layer is too few, so `layers` is thrown. The ribbon of 0 is never looked at.

**Why this example?** The checks run from the top of the family downward and stop at the first wrong value.

### Brute force

Copy the weight check and the numbering into every child. Soon one copy takes the number first, another checks first, and the desk's count is wrong for one kind.

### Optimal

The parent's constructor makes the parent part whole: check, then number. The child calls it first, checks its one value and keeps it. `charge` follows the same shape, the parent's charge and a bit more.

```text
    «interface»
      Desk <-------- Parcel
    nextNumber     1. check weight, 2. take a number
                   number, charge
                   ^            ^
                   |            |
           FragileParcel    ColdParcel
           3. check layers  3. check hours
                   ^
                   |
           GiftParcel (the program's)
           4. check ribbon
```

## Writing The Solution

Make one `Parcel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a parcel and the extra space is O(1) for a parcel.

Common mistake: Checking the child's value before calling the parent, or not calling the parent at all. Then the rules of `Parcel` no longer hold for every parcel.

**Let each class check what it owns, the parent first.**
