## Samasya

**Yard ki har command, block move samet, constant time mein kaise chale?**

```text
Input     Output
2 7       1
1 1       0 0
1 1       -
1 1       2 1 3
3 2 3 2
2 1 2
5 2
8 1
```

Block 2, 3 track 1 se nikal kar track 2 ke ant mein lagta hai. Coach 1, jo ab track 1 par akela hai, wahan se uth kar coach 2 ke peeche lagta hai, to track 2 par 2 1 3 hai.

## Samasya samjho

- Hilane wali commands coach ka naam leti hain, track ka nahi.
- Shed ek queue hai: jo pehle aaya wo pehle niklega.
- Block ka apna order bana rehta hai.

> **Note:** block ko usi track ke peeche bhejna allowed hai aur shayad kuch na badle.

## Hal tak pahuncho

### Example 1: ek track ko ghumana

Track 1 par 7, 8, 9 hain. Yard ko ek chain samjho: `[start1] 7 8 9 [end1]`. `moveBlock(7, 8, 1)` tukda 7 8 kaat kar `end1` se theek pehle jod deta hai: `9 7 8`. Sirf teen kaatne wali jagahon ke links badalte hain.

**Kyun ye example?** isse dikhta hai ki lamba block bhi ek coach jitna hi mehenga hai.

### Brute force

Har track ki `vector` ya `list` rakho aur naam wale coach ko dhoondho. 40000 coaches aur peeche wale coaches ke 40000 sawaalon par ye hazaar million se zyada steps hain.

### Optimal

Poore yard ke liye ek `list<int>` rakho, har track ka ek start aur ek end marker (value 0) ke saath. Har coach ka iterator ek `vector` mein rakho, aur markers ke iterators do aur mein. `splice(pos, line, it)` ek node ko `pos` se pehle jodta hai; `splice(pos, line, first, last)` poori range jodta hai, aur source aur target ek hi list hone se kuch ginta nahi, constant time hai. Isliye kisi command ko track jaanna nahi padta. Shed `deque<int>` hai; wapas aane par coach ko naya iterator milta hai.

## Code likho

Ek `Yard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n + k) hai.

Aam galti: range ke end mein `where[b]` dena; range apne end se pehle rukti hai, isliye `next(where[b])` chahiye.

**List nodes ke iterators rakho aur unhe `splice` se hilao.**
