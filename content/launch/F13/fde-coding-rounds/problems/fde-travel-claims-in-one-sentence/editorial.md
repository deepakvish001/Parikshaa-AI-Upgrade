## Problem

**Read rules that are given as data, and answer a claim with the strictest rule that speaks, and its name.**

```text
Input
1
{"rules": [{"name": "no bill", "then": "refuse", "all": [["bill", "missing"]]}, {"name": "by air", "then": "director", "all": [["by", "is", "air"]], "unless": [["team", "is", "medical"]]}, {"name": "air for the medical team", "then": "manager", "all": [["by", "is", "air"], ["team", "is", "medical"]]}, {"name": "small", "then": "pass", "all": [["rupees", "at most", 2000]], "unless": [["claims_this_week", "at least", 3]]}], "claims": [{"rupees": 450, "by": "bus", "team": "water", "claims_this_week": 1, "bill": "B-17"}, {"rupees": 1800, "by": "air", "team": "medical", "claims_this_week": 1, "bill": "B-18"}, {"rupees": 450, "by": "bus", "team": "water", "claims_this_week": 3, "bill": "B-19"}]}

Output
[{"answer": "pass", "because": ["small"]}, {"answer": "manager", "because": ["air for the medical team"]}, {"answer": "manager", "because": []}]
```

The medical flight in sample 1 meets two rules: `small` would let it pass, the other sends it to Ms. Hembrom. The stricter one wins.

## Understand The Problem

- `all` needs every condition, `unless` needs only one.
- A missing field makes each test false except `missing`.
- "No rule speaks" is an answer too: a person looks.

> **Note:** Read your four rules back to the customer. Ms. Hembrom had never said what happens with a bus ride of 3,000 rupees, and that is the best question of the interview.

## Coming Up With The Solution

### Example 1: a rule "by air and team is not medical", and a claim without a team

`by` is `air`, so the first condition holds. The team is empty. Is it "not medical"? We do not know. The rule is silent, nothing else speaks, and the claim goes to a person with an empty `because`.

**Why this example?** `!=` in the program says yes at once, and an empty field would have decided.

### Brute force

Ask for the four answers one after the other, `refuse` first, and search all rules with that answer. The first group with a speaking rule wins. The rules are read up to four times.

### Optimal

One small function tells whether a condition holds, and it handles missing fields before anything else. A rule speaks if all of `all` and none of `unless` hold. Collect the names of the speaking rules under their answer in one walk, then take the strictest answer that has names.

## Writing The Solution

Read the input, call `decide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · c) for r rules with c conditions, for each claim and the extra space is O(r).

Common mistake: Letting the order of the rules decide. It works until somebody adds a rule at the end of the list.

**Keep the rules as data, the engine small, and let each answer say why.**
