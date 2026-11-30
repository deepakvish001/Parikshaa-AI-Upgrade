**Swap** means: exchange the values of two variables. If `left` is 5 and `right` is 8, after a swap `left` is 8 and `right` is 5.

The first idea most people try is wrong:

```text
left ← right      (left is 8)
right ← left      (right is 8 too: the 5 is lost)
```

The moment `left` gets 8, its old value 5 is gone, so `right` can only copy the 8. The fix is a third box, `temp`, that keeps a copy before anything is overwritten:

```text
temp ← left
left ← right
right ← temp
```

Think of two glasses, one with milk and one with juice. To exchange them you need an empty third glass. The dry run below follows these 3 steps with real values.
