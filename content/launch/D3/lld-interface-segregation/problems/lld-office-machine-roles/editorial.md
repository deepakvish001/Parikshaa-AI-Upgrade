## Problem

**Give each machine only the methods for work it can do.**

```text
Input                     Output
7                         desk printed bill
simple desk               hall scan 1 letter
office hall               hall sent letter to 5550123
print desk bill           hall printed notice
scan hall letter          hall scan 2 photo
fax hall letter 5550123
print hall notice
scan hall photo
```

`desk` prints. `hall` prints, faxes and scans twice, so its scans are numbered 1 and 2.

## Understand The Problem

- An interface is a promise. An empty method is a promise that is not kept.
- The program trusts the interfaces, so it can only be as honest as your classes are.
- A scan count belongs to one machine, so it is a field of the object.

> **Note:** This is interface segregation: nobody should carry methods that they do not need.

## Coming Up With The Solution

### Example 1: a small shop with two machines

The machine `till` is a `SimplePrinter` and `back` is a `CopyMachine`. The question what they can do gives `print` and `print scan`. A fax with `back` gives `cannot`, and its first scan still gets the number 1.

**Why this example?** The refusal comes from the shape of the class. No machine had to write code for it.

### Brute force

Keep one `Machine` interface and give an empty body to whatever a machine cannot do. It costs nothing today. But a caller gets an empty text instead of a clear answer, and each new method of `Machine` has to be added to every class.

### Optimal

Take one interface for each kind of work. `SimplePrinter` takes `CanPrint`, `CopyMachine` adds `CanScan`, and `OfficeMachine` adds `CanFax`. An office machine does all that a copy machine does, so it can grow out of it and only add the fax.

```text
  «interface»      «interface»      «interface»
   CanPrint          CanScan           CanFax
   printPage         scanPage          faxPage
    ^  ^  ^           ^    ^              ^
    |  |  |           |    |              |
    |  |  +-----------|----+--------------+---- OfficeMachine
    |  +--------------+------------------------ CopyMachine
    +------------------------------------------ SimplePrinter
```

## Writing The Solution

Make one `SimplePrinter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1) for a machine.

Common mistake: Throwing an error in the method that does not fit. The method is still there, so the class still claims the work, and the user learns the truth only when it is too late.

**If a method has nothing to do in a class, the interface is too wide.**
