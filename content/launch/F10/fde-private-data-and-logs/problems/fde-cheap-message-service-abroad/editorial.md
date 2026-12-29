## Problem

**Pick the cheapest service whose every place is allowed for every field, and say why the others are not.**

```text
Input
2
{"fields": ["name", "hb"], "services": [{"name": "Chirag SMS", "price": 9, "stores": ["US"], "backups": ["US"], "support": ["IN"]}, {"name": "Doot", "price": 14, "stores": ["IN"], "backups": [], "support": ["IN"]}, {"name": "Pawan", "price": 20, "stores": ["IN"], "backups": ["IN"], "support": []}], "kinds": {"name": "person", "hb": "health", "centre": "open"}, "allowed": {"person": ["IN", "SG"], "health": ["IN"], "open": ["*"]}, "home": "IN"}
{"fields": ["centre"], "services": [{"name": "Chirag SMS", "price": 9, "stores": ["US"], "backups": ["US"], "support": ["IN"]}, {"name": "Doot", "price": 14, "stores": ["IN"], "backups": [], "support": ["IN"]}], "kinds": {"name": "person", "hb": "health", "centre": "open"}, "allowed": {"person": ["IN", "SG"], "health": ["IN"], "open": ["*"]}, "home": "IN"}

Output
{"service": "Doot", "why_not": {"Chirag SMS": ["US"]}}
{"service": "Chirag SMS", "why_not": {}}
```

Chirag SMS is the cheapest, but neither a name nor a health value may be on its servers in US. Doot and Pawan are fit, and Doot costs 14. Without private fields Chirag SMS wins.

## Understand The Problem

- All three lists count: servers, backups, support.
- An empty list and a missing list say different things.
- A field without a kind may be only at home.

> **Note:** The list `why_not` is worth as much as the choice. With it the lab can go back to the cheap service and ask for a backup in India.

## Coming Up With The Solution

### Example 1: a reminder that holds a name and a slot

`name` may be in IN and SG, `slot` anywhere. A service with servers in IN and backups in US reaches IN and US. US is forbidden by `name`, so the service is out with `["US"]`, although `slot` has nothing against it.

**Why this example?** It shows that one strict field decides for the whole message.

### Brute force

Make a table of all places against all fields and read it for every service. It costs places times fields and gives the same answer.

### Optimal

Turn each field into its list of countries first. Then, for each service, join its three lists, keep the places that some field forbids, and if there are none, compare the price. A strict `<` keeps the first of equal prices.

## Writing The Solution

Read the input, call `pick_service`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · p · f) per case and the extra space is O(p).

Common mistake: Reading a missing list as an empty one. The service that kept silent about its backups would then look like the safest of all.

**Data is where all its copies are, and silence is not a yes.**
