## Problem

**Repair a program that should tell which typed village names are really the same name.**

```text
Input            Output
1                2
4                1 1 3 1
0917 095D
0917 0922 093C
0917 0922
0917 095D
```

Names 1, 2 and 4 become the same code points, so all three point to number 1. Name 3 has no nukta mark and stays alone: 2 different names.

## Understand The Problem

- One picture on the screen can have several storages.
- A missing mark is a real difference; the order of two free marks is not.
- Wide and circled digits are plain digits in other clothes.

> **Note:** A model that skips this step learns the same village as two words, each with half of the examples.

## Coming Up With The Solution

### Example 1: a house number

Take `0915 FF13` and then `0915 0033`. The broken program keeps the wide digit, so it makes two groups. With NFKC both become `0915 0033`, and both get number 1.

**Why this example?** Here only the choice of the form matters, so the first mistake can be seen alone.

### Brute force

Take every name apart and compare it with all names before it. For 5000 names that is about 12 million comparisons.

### Optimal

There are two mistakes. The program looks for `key` but stores `name`, so a name whose typed form is not its normal form is never found again: store `key`. And `NFC` joins marks only; it leaves compatibility forms alone, so use `NFKC` (`NFKD` works too). Then the dictionary answers each name in one step.

## Writing The Solution

Read the input, call `same_name_groups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: Throwing away all marks to be safe. Then two different villages, one with a nukta and one without, become one.

**Normalise once, and use only the normal form from then on.**
