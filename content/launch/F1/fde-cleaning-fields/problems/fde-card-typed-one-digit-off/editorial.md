## Problem

**Sort typed cards into known, new, repaired and "ask the patient", without ever mixing two people.**

```text
Input
1
{"known": ["31045869", "40719263", "70001233"], "typed": ["3104 5869", "40719563", "7000123"]}

Output
{"card": "31045869", "status": "known"}
{"card": "40719263", "status": "typo"}
{"card": null, "status": "ask"}
```

One card is in the list, one is a slip with a single possible card, and one is too short to be a card.

## Understand The Problem

- The check mark answers: was there a slip?
- The list answers: which card was meant?
- Two possible cards are no answer.

> **Note:** Even a clear repair should be shown at the counter: "Is this Meena Joshi?" One question costs less than a mixed medicine history.

## Coming Up With The Solution

### Example 1: the list `11111112` and the typed card `11111121`

The digits `1111112` give 2 + 3 + 4 + 5 + 6 + 7 + 16 = 43, and the remainder is 10. The mark should be `X` but is `1`, so there was a slip. The last two signs are swapped compared with `11111112`. It is the only near card, so the status is `typo`.

**Why this example?** The slip moves the check mark itself, and the remainder 10 comes in too.

### Brute force

From the typed card make all cards that one slip could have changed into it, about ninety, and keep those in the list.

### Optimal

Work out the mark first. If it is right, only the list decides between `known` and `new`. If it is wrong, walk over the list and count the places that differ: one place, or two neighbours crossed. Accept a single result only.

## Writing The Solution

Read the input, call `check_card`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) per typed card, k known cards and the extra space is O(k).

Common mistake: Looking for near cards without checking the mark. Then a new card is called a slip, and with a softer rule it even gets another patient's number.

**The mark finds the slip, the list finds the card, and doubt goes to a person.**
