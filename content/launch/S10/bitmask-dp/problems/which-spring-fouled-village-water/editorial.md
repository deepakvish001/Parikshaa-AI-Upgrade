## Problem

**Find the cheapest amount of money that always names the one dirty spring, or report that it cannot be done.**

```text
Input     Output
3 2       4
3 2 110
1 1 100
```

Testing spring 1 alone costs 1 either way. After a no, springs 2 and 3 are left, and the other test settles them for at most 3. So 4 is always enough.

## Understand The Problem

- A test is a group of springs with one price for yes and one for no.
- The next test may depend on the earlier answers, so a plan is a tree.
- The cost of a plan is its most expensive branch, not the average.

> **Note:** Each branch pays its own price. Adding the larger price of a test to the worse branch gives an answer that is too high.

## Coming Up With The Solution

### Example 1: cheap no, dear yes

Take 3 springs and single tests that cost 40 for yes and 1 for no. Test spring 1: yes ends at 40. No leaves springs 2 and 3 after 1 rupee. Test spring 2: yes costs 1 + 40, no costs 1 + 1. The worst case is 41, and no plan can pay less than one yes.

**Why this example?** It shows that the two branches of a test have to be priced one by one.

### Brute force

Try every test first and solve both sides again by recursion. The same set of suspects is solved again and again, and with 16 springs this never ends.

### Optimal

After any answers, only one thing matters: which springs can still be dirty. That is a set, at most 65536 of them. A test with group t splits set S into S AND t and the rest. It helps only if both parts are not empty. Its cost is max(a + cost[yes part], b + cost[no part]), and cost[S] is the smallest such value. Both parts are smaller than S, so going from mask 1 upwards is a correct order.

## Writing The Solution

Read the input, call `cheapestSearch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-spring-fouled-village-wa-run]]

The time complexity is O(2^n · m) and the extra space is O(2^n).

Common mistake: picking the test that halves the set. With different prices an uneven split is often cheaper.

**When answers narrow down suspects, the set of suspects is the whole memory you need.**
