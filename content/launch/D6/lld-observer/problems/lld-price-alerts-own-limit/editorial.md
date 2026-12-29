## Problem

**Tell many buyers about prices, while each one decides alone when a price is worth a message.**

```text
Input             Output
8                 yes
limit asha 500    yes
limit ravi 300    -
watch asha lamp   asha:lamp:450
watch ravi lamp   -
set lamp 800      asha:lamp:300 ravi:lamp:300
set lamp 450
set lamp 700
set lamp 300
```

At 450 only asha's limit is reached. 700 makes her alert ready again, and 300 is within both limits.

## Understand The Problem

- The board tells about changes. The alert decides about messages.
- "Once until it was above" is a memory, and it is kept for each item.
- The outbox is handed in, so the alert never prints anything itself.

> **Note:** The board asks nothing of a watcher. That is why the program's `Echo`, which has no limit, works on the first day.

## Coming Up With The Solution

### Example 1: two alerts on onions

Limits 30 and 20. The price 25 comes: the first alert speaks, the second does not. Then 18: the first is still quiet, since it was never told a price above 30, and the second speaks. Then 40 makes both ready, and 20 makes both speak.

**Why this example?** Two alerts hear the same prices and still answer differently.

### Brute force

Keep name and limit in the board and compare there. Then the board needs a field for every wish of every buyer, and a watcher with another rule means changing it.

### Optimal

`PriceBoard` holds the prices and, for each item, the list of watchers. It only finds out whether the price changed. `LimitAlert` holds the limit and a set of items that are low now. A price above the limit takes the item out of the set; a low one puts it in, and speaks only if it was not there.

```text
  PriceBoard -------------->   «interface»
  watch, unwatch     0..*      PriceWatcher
  setPrice                  priceChanged(item, price)
                                ^          ^
                                |          |
                           LimitAlert     Echo (the program's)
                                |          |
                                v          v
                               «interface» Outbox
                            send(name, item, price)
```

## Writing The Solution

Make one `PriceBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) for a command and the extra space is O(watches + prices).

Common mistake: Filtering inside the board. It seems to save calls, but the alert is then never told the high price, so it cannot know that it may speak again.

**The one with the news tells it; the one who listens decides what it is worth.**
