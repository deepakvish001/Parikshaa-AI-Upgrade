## Problem

**Where do you keep records about patient objects so that neither the patient nor the vault shows them?**

```text
Input                Output
1 7                  OK
ravi 4               OK
admit 0 1 12         1 fever
write 0 1 12 fever   DENIED
read 0 1 12          UNKNOWN
read 0 1 13          UNKNOWN
read 1 1 12          open 0
copy 1
read 0 2 12
```

The first three commands use the right pin. Pin 13 is denied. The other hospital and the look-alike copy have no record, because a record belongs to one object in one vault.

## Understand The Problem

- The key is the object itself, not its name or bed.
- The two vaults are separate, and `move` passes a record between them.
- The line `open 0` fails if a vault has any property.

> **Note:** a frozen object silently ignores a new property, so writing on the patient cannot work.

## Coming Up With The Solution

### Example 1: two patients who look alike

Admit patient 1 with pin 3, then make `copy 1` as patient 2. A `read` of patient 2 looks up a different key, finds nothing and answers `UNKNOWN`. A string key made from name and bed would wrongly find the record of patient 1.

**Why this example?** equal contents do not make two objects the same key.

### Brute force

Keep one list of records with the vault and patient number in each, and search it for every command. It is right but slow, and a list is open to everyone.

### Optimal

Make one `WeakMap` outside the class. In the constructor store `records.set(this, new WeakMap())`. Each method takes the vault's own map and finds the patient object in it. `move` can read the other vault's map because the code is in the same module. A WeakMap also lets a forgotten patient be freed, with its record.

## Writing The Solution

Make one `Vault`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) a command and the extra space is O(n + q).

Common mistake: using `this.records`, which makes the data visible, or a key built from name and bed.

**A WeakMap is a private drawer whose keys are the objects themselves.**
