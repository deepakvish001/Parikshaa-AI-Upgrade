## Problem

**Let the service work with any list of rules, and keep looking and storing apart.**

```text
Input               Output
8                   short-name
name 3 8            too-young
age 18              ok
open                short-name too-young
check om 20 pune    1 asha
save asha 17 pune
save asha 18 pune
save om 15 kochi
stored
```

Both rules are asked each time. A name of 2 letters and an age of 15 give two words. Only asha at 18 passes and is stored.

## Understand The Problem

- A `Rule` knows one limit and one word.
- `ProfileService` knows when to store, but no limit.
- `ProfileStore` knows how to keep a profile, but not whether it is good.

> **Note:** `check` and `save` share the walk over the rules. The call to `put` stands in `save` alone.

## Coming Up With The Solution

### Example 1: a hostel for older students

The rules are age 21 and city pune, and the service is opened. A person of 19 from kochi gives `too-young wrong-city`, and nothing is stored. Then the program adds a name rule to its list. A person of 22 from pune named om still gets `ok`, because the open service has two rules.

**Why this example?** The late rule shows whether the service holds its own list or the program's.

### Brute force

Leave the `if` lines in `save` and add a setting for each hostel. The third hostel wants a rule about the city, and the service must be opened again. To test one limit you also need a store.

### Optimal

Give each `if` a class with `problem(profile)`. The service copies the list, asks every rule and collects the words. `save` adds one decision: store only when the list is empty. A new rule is a new class, and the service stays as it is.

```text
   «interface» Rule                 «interface» ProfileStore
     problem(profile)                 put(profile)
      ^    ^    ^    \                /        ^
      |    |    |     \ 0..*       1 /         |
      |    |    |      ProfileService     the program's store
      |    |    |      check, save
      |    |    |
      |    |    CityRule (the program's)
      |    AgeRule
      NameRule
```

## Writing The Solution

Make one `ProfileService`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a question and the extra space is O(r).

Common mistake: Putting the call to the store in the method that checks. It saves a line, and then a form that only wants to show the problems fills the store.

**Rules say what is wrong, the service says what happens next.**
