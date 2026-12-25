## Problem

**How can a whole batch of charges stay together when each charge locks by itself?**

```text
Input            Output
2                50
1 50             60
2 30 3 10 20 5   80
                 85
                 115
                 115
```

The single charge gives 50. The batch of 10, 20 and 5 gives 60, 80 and 85 without a break. The visitor paid during it, but is written last: 115.

## Understand The Problem

- Both `charge` and `charge_all` change the same balance.
- The passbook order is printed, so a charge that slips into the middle of a batch is seen.

> **Note:** a plain `Lock` does not remember who holds it.

## Coming Up With The Solution

### Example 1: a batch of two and a visitor

The batch is 4 and 6, the visitor pays 1. `charge_all` takes the lock. It calls `charge(4)`, which takes the lock again and writes 4. The visitor now asks for the lock and must wait. `charge(6)` writes 10. The batch ends and frees the lock, and only then the visitor writes 11.

**Why this example?** the inner `charge` could enter because the same thread already held the lock.

### Brute force

Let `charge_all` repeat the body of `charge` under a plain lock instead of calling it. It works, but the rule about the balance then lives in two places, and the statement asks for a call to `charge`.

### Optimal

Use one `threading.RLock` for the object. `charge` holds it around the read and the write. `charge_all` holds it around the whole loop. Inside, each `charge` takes it a second time; an `RLock` counts this and is free again only after the matching number of releases. Other threads wait the whole time.

## Writing The Solution

Make one `MessAccount`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total amounts) and the extra space is O(1).

Common mistake: using `Lock`, so the batch waits for itself; leaving the batch unlocked; or giving the batch a second lock that single charges never ask for.

**One data, one lock, and make it reentrant when your own methods call each other.**
