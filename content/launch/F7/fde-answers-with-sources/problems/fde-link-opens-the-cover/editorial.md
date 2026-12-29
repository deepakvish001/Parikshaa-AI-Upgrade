## Problem

**Take the reader from an answer to the very page the rule stands on.**

```text
Input
1
{"book": {"folder": "https://rules.sarvodaya.example/", "file": "Hostel Rules.pdf", "front": 0, "pages": [0, 900, 2100, 3300]}, "start": 2500}

Output
{"label": "page 3", "link": "https://rules.sarvodaya.example/Hostel%20Rules.pdf#page=3"}
```

Place 2500 lies between 2100 and 3300, so the passage is on the third page of the file.

## Understand The Problem

- `start` is kept from the day the document was cut into passages; without it no page can be found.
- The link uses the page of the file, the label the printed one.
- The name of a file is typed by people: spaces, `#`, `%` and Hindi letters all occur.

> **Note:** A passage may run over to the next page. The first character decides, since reading begins there.

## Coming Up With The Solution

### Example 1: a handbook with a cover and a contents page

Front 2, pages begin at 0, 0, 300, 800. Start 300: three pages begin at 300 or before, so the file page is 3 and the printed one is 1. Start 299 is on file page 2, a front page.

**Why this example?** One character more or less changes the page here, so an unclear comparison shows at once.

### Brute force

Work out where every page begins and ends, and look for the page whose range holds `start`. A scanned page has an empty range and is never chosen. For one link that is quick.

### Optimal

The pages are already in order, so a binary search tells how many begin at `start` or before it. That count is the page in the file. Take away `front` for the label, and write the name in percent form.

## Writing The Solution

Read the input, call `page_link`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log p) per case and the extra space is O(1).

Common mistake: Leaving the `#` of `Circular #14.pdf` in the address. The browser cuts the address there and asks for a file named `Circular `.

**Count in the file for the machine, and in print for the reader.**
