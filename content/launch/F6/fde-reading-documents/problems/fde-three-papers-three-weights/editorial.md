## Problem

**Decide each field by the most important paper that proves its value, and name the papers that disagree.**

```text
Input
1
{"papers": [{"kind": "invoice", "revision": 1, "text": "net 4820 kg value 12400 USD", "readers": [{"net_kg": "4820", "value": "12400"}, {"net_kg": "4820", "value": "14200"}]}, {"kind": "packing_list", "revision": 2, "text": "40 cartons net 4280 kg", "readers": [{"net_kg": "4280"}, {"net_kg": null}]}, {"kind": "bill_of_lading", "revision": 1, "text": "said to weigh 4820 kg", "readers": [{"net_kg": "4820"}, {"net_kg": "4820"}]}], "ranks": {"net_kg": ["packing_list", "bill_of_lading", "invoice"], "value": ["invoice"]}}

Output
{"net_kg": {"against": ["bill_of_lading", "invoice"], "from": "packing_list", "value": "4280"}, "value": {"against": [], "from": "invoice", "value": "12400"}}
```

The weight comes from the packing list alone, although two papers say 4820. They are listed under `against`, so the clerk can ask the supplier.

## Understand The Problem

- `from` with a value of `None` means "this paper decides, but read it yourself".
- A withdrawn revision has no say, not even to fill a gap.
- Evidence comes before rank: a value that stands nowhere in the paper was never said.

> **Note:** The rank belongs to the customer. Keep it in a table that the broker can read and change, not in the code.

## Coming Up With The Solution

### Example 1: a field with a torn paper

The rank is certificate, invoice. In the certificate one reader found `Korea` and the other `South Korea`, and both stand in its text. The invoice says `South Korea`. The certificate decides, but it is torn: value `None`, from the certificate, nobody against.

**Why this example?** It is tempting to let the invoice settle it. But then the origin on the form comes from a paper that the port does not accept for it.

### Brute force

Fill a table with what each kind of paper says about each field, comparing word lists at every place, and read the table along each rank. It is right, but it also works out what nobody asks for.

### Optimal

First keep the newest paper of each kind. Then a small function gives, for a kind and a field, the set of proven values: empty is silent, one is an answer, two is torn. Walk along the rank, drop the empty sets, and the first one left decides. A later set that is not equal to it is against.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + f · k) text searches per case, k kinds in a rank and the extra space is O(p).

Common mistake: Counting votes. A bill of lading is often typed from the invoice, so its vote is the same vote twice.

**Know which source counts before they disagree.**
