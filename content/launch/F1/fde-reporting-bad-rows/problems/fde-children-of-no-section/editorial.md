## Problem

**Find the parents that are missing, name each of them once, and load the children who have what they need.**

```text
Input
1
{"schools": ["GPS-04", "KV-2"], "sections": [{"row": 2, "school": "GPS-04", "section": "A"}, {"row": 3, "school": "KV-2", "section": "A"}, {"row": 4, "school": "GPS-09", "section": "A"}], "children": [{"row": 2, "id": "S1", "school": "GPS-04", "section": "A", "sibling": null}, {"row": 3, "id": "S2", "school": "GPS-04", "section": "B", "sibling": null}, {"row": 4, "id": "S3", "school": "GPS-09", "section": "A", "sibling": null}, {"row": 5, "id": "S4", "school": "GPS-04", "section": "B", "sibling": "S1"}, {"row": 6, "id": "S5", "school": "KV-2", "section": "A", "sibling": "S77"}], "known": ["S50"]}

Output
{"load": [2, 6], "missing": [{"children": [4], "sections": [4], "value": "GPS-09", "what": "school"}, {"children": [3, 5], "sections": [], "value": "GPS-04/B", "what": "section"}, {"children": [6], "sections": [], "value": "S77", "what": "child"}]}
```

`GPS-09` is asked for from both sheets, so it is one entry with two lists. Rows 3 and 5 wait for the same section. The sibling of row 6 is unknown, and that does not stop the child.

## Understand The Problem

- A section is known by its school and its name together.
- A missing school hides the question of its sections.
- A sibling must really go in, or be in the system already.

> **Note:** Load the parents first and the children after them, in one transaction, or a stop in the middle leaves the very orphans you wanted to avoid.

## Coming Up With The Solution

### Example 1: two sisters who name each other

`S1` in row 2 names `S2`, and `S2` in row 3 names `S1`. The first pass finds that both have their school and section. Only then is the set of loaded children complete, and the second pass finds both names in it.

**Why this example?** With one pass, the sister above is always told that the one below is missing.

### Brute force

Search the lists again for each child: all schools, all section rows, all children. It gives the right answer, and with 400 children it looks at 160,000 pairs for the siblings alone.

### Optimal

Put the schools into a set and the sections of real schools into a set of pairs. Decide for each child: school missing, section missing, or going in. Build the set of those who go in, add last year's IDs, and check the siblings. One dict, keyed by the missing thing, gathers the rows.

## Writing The Solution

Read the input, call `missing_parents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + c) for s section rows and c children, and sorting what is missing and the extra space is O(s + c).

Common mistake: Checking the section by its name alone. Nearly every school has a `B`, so the test never fails, and the child stands in a section that is not there.

**Name the missing parent once, and let its children wait behind it.**
