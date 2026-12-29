## Problem

**Turn lines of text into rules and find the first one that fits a ticket.**

```text
Input                                       Output
8                                           added
op least atleast                            added
op is equal                                 added
load rest 1 asha                            manager
load vip 50 manager plan is 3 age least 2   ravi
load old 20 ravi age least 5                asha
ask plan 3 age 7
ask plan 1 age 7
ask plan 3 age 1
```

`vip` with 50 is asked first, then `old` with 20, then `rest` with 1. Each ticket goes to the first of them that fits.

## Understand The Problem

- The words of the operators are data as well: the table learns them from outside.
- Refusing comes before changing. A line is read to its end first, and only then the table is touched.
- Equal priority needs an order too, and it is the order of loading.

> **Note:** A rules table is a small language. `load` is its reader and the rule objects are what the reader understood.

## Coming Up With The Solution

### Example 1: two rules with the same priority

`x` and `y` both have 5, `x` came first. The list is x, y. Now `x` is loaded again: the old one leaves, the new one goes behind all rules with 5 or more. The list is y, x.

**Why this example?** One list holds both orders, so `decide` needs no comparing at all.

### Brute force

Keep the text and split it again for each ticket, with an `if` for each operator word. A spelling mistake shows up only when a ticket comes, and a new operator means opening the table.

### Optimal

Let `Condition` hold the operator object, let the rule hold its conditions, and let the table hold the rules by priority. Each class has one reason to change: the form of the line, the meaning of a condition, the choice.

```text
   text line
       |  load
       v
   RuleTable ---------> LoadedRule ----------> Condition
   addOperator   0..*   name, priority   0..*  field, number
   load                 person                     |
   decide               fits(ticket)               | 1
       |                                           v
       |  word -> object                      «interface»
       +------------------------------------>  Operator
                                         holds(value, number)
                                     ^ (the program's kinds)
```

## Writing The Solution

Make one `RuleTable`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · c) for a ticket, O(r + c) for a line and the extra space is O(r · c).

Common mistake: Keeping the word instead of the operator. It looks the same until somebody gives the word a new meaning, and old rules change silently.

**Read text once at the border, and work with objects inside.**
