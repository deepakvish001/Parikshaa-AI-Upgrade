## Problem

**Run one app on any vendor by hiding store, queue and mail behind one factory.**

```text
Input               Output
9                   shop-bill-files shop-bill-jobs shop-bill-mail
cloud nimbus shop   ok
app bill            refused
names               ok
place asha 40       shop-bill-mail>asha
place ravi 101      140
place ravi 100      shop-bill-mail>ravi
work
used
work
```

Nimbus keeps 40 and 100 and refuses 101. The queue gives `asha` first, and the mail puts its own name in front.

## Understand The Problem

- Every row of the table is a rule of a product or of the factory, not of the app.
- Store, queue and mail of one cloud share one set of given names. That is state of the factory.
- The base is cut again for its ending, so `-2` always survives.

> **Note:** A factory can do more than call constructors. Here it also gives each product a name that the vendor allows.

## Coming Up With The Solution

### Example 1: one queue name asked for twice

At Stratus an app `z` asks for `a-jobs` and gets `a_jobs_z`. A second request finds it taken and gets `a_jobs_z_2`, 10 characters, so nothing is cut.

**Why this example?** It shows the ending without the cut. In sample 2 both happen.

### Brute force

Keep the vendor's word in `OrderApp` and write an `if` for names, limits, order and mail. Two vendors and 5 rules make 10 branches in one class, and each test of the app needs a vendor.

### Optimal

Write `Names` with separator, longest length and a set. Each cloud owns one and uses it in all three methods. The products hold the limits, the order and the form of the mail. `OrderApp` asks the factory three times in its constructor and then only calls interfaces. The program's own cloud works at once.

```text
  OrderApp ----------> «interface» Cloud
  place, work           makeStore, makeQueue, makeMail
  names, used              ^            ^           ^
     |                     |            |           |
     |               NimbusCloud  StratusCloud   the program's cloud
     | 1 each              |            |
     |                     +--> Names <-+   one for each cloud object
     v                          separator, longest, given
  «interface» Store   LimitPerFile, LimitInAll
  «interface» Queue   OldestFirst, NewestFirst
  «interface» Mail    NimbusMail, StratusMail
```

## Writing The Solution

Make one `OrderApp`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for each call of the app, O(m) tries for a name when m are given and the extra space is O(n) for n kept texts and names.

Common mistake: Checking a size or cutting a name in the app, because one vendor needs it. The next vendor has another limit, and the app is wrong there.

**Put each vendor's rules into its own family, and let the app speak only to interfaces.**
