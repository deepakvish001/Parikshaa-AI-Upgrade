## Problem

**Follow the nightly list, but let no broken list take away a site's guards.**

```text
Input
1
{"few": 1, "percent": 20, "workers": {"G1": "Port", "G2": "Port", "G3": "Port", "G4": "Port", "G5": "Port"}, "nights": [{"list": {"G1": "Port", "G2": "Port", "G3": "Port", "G4": "Port"}, "approved": []}, {"list": {"G1": "Port", "G9": "Port"}, "approved": []}]}

Output
{"nights": [{"held": {}, "removed": ["G5"]}, {"held": {"Port": ["G2", "G3", "G4"]}, "removed": []}], "workers": {"G1": "Port", "G2": "Port", "G3": "Port", "G4": "Port", "G9": "Port"}}
```

One missing guard is normal and is removed. Three of four are not, so they are held.

## Understand The Problem

- Adding is harmless, removing is not, so only the removing is guarded.
- The limit is for each site: a whole small site can vanish inside a small total.
- An approval is about a list of names, not about a site.

> **Note:** Tell the agency on the same night, by a message with the names and the count. A hold that nobody hears of is a slow leak: people who really left keep their passes.

## Coming Up With The Solution

### Example 1: a yes that arrives with a worse list

Last night three of six were held, and today the agency says yes. Tonight one of the three is back, and two others are missing. The two approved names still missing are removed. The two fresh ones are a third of the site, so they are held.

**Why this example?** The yes was right when it was given, and it would be wrong for tonight's names.

### Brute force

Judge each guard alone and count his site again for him. It is right, but with thousands of guards it counts the same site thousands of times.

### Optimal

Before writing anything, collect the missing names and the size of each site in one pass. At each site, take out the approved names, compare the rest with `few` and `percent`, and remove or hold them together. Then write tonight's list into the book.

## Writing The Solution

Read the input, call `run_night`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(guards) per night and the extra space is O(guards).

Common mistake: Reading "approved" as "switch the check off for this site tonight". If the export breaks worse tonight, everybody goes.

**Approve names, not switches.**
