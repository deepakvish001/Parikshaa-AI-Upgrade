## Problem

**Give each page of a mixed scan the kind of its paper, by the title at its head.**

```text
Input
1
{"titles": {"commercial_invoice": ["invoice", "commercial invoice"], "packing_list": ["packing list"], "certificate": ["certificate of origin"]}, "pages": [["Luma Lighting Co.", "PACKING-LIST:", "40 cartons"], ["", "Commercial Invoice No. 4471", "Total 12400 USD"], ["Certificate of Origin"]]}

Output
["packing_list", "commercial_invoice", "certificate"]
```

Each page has its title in the head, only never in the same line. Capital letters, the hyphen and blank lines make no difference.

## Understand The Problem

- The head is counted without blank lines, because scans are full of them.
- The topmost line with a phrase decides, even if a longer phrase stands below it.
- The longest phrase matters only inside one line.

> **Note:** Such rules settle most pages for nothing. Only pages that stay `unknown` need a call to a model or a person.

## Coming Up With The Solution

### Example 1: a waybill of two pages

Page 1 begins with a company name and then `SEA WAYBILL`. The first line holds no phrase, the second one does: waybill. Page 2 shows only container numbers in its head, so it is a waybill too.

**Why this example?** It shows both ways a page gets its kind: by its own title or from the page before.

### Brute force

For each word of a line compare the next words with each phrase. It is right, but it walks through the table again for every word.

### Optimal

Turn everything that is no letter or digit into spaces, join the words, and put a space at both ends. A phrase with spaces around it is then a simple search. Collect length and place of each hit in the line and take the longest. Keep the last kind for pages without a title.

## Writing The Solution

Read the input, call `kinds_of`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p · f) line searches per case, p pages and f phrases and the extra space is O(1).

Common mistake: Asking whether `invoice` is in the text. Almost every paper of a shipment names the invoice it belongs to.

**A paper is what its title says, not what it mentions.**
