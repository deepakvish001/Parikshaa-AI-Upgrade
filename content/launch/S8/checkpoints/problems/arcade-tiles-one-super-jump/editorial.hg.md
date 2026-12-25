## Samasya

**Pehle se aakhri tile tak ka best score batao, jumps 1 se k lambe aur ek jump kitna bhi lamba.**

```text
Input             Output
6 2               12
5 -4 -6 -3 -8 7
```

Tile 2 se 5 sab negative hain. Super jump tile 1 se tile 6 par jaakar un sabko chhod deta hai, aur score 5 + 7 = 12 hota hai.

## Samasya samjho

- Tile 1 aur tile n par utarna zaroori hai, aur unke points gine jaate hain.
- Normal jump 1 se k tiles chalta hai; super jump kitna bhi, sirf ek baar.
- Super jump kabhi use na karna bhi chalta hai.

> **Note:** Super jump maarna zaroori nahi, isliye jawab used aur unused results me se behtar wala hai.

## Hal tak pahuncho

### Example 1: beech me ek gehra gaddha

Points 3, -8, -8, 5 lo, k = 1. Bina super jump score 3 - 8 - 8 + 5 = -8 hai. Tile 1 se tile 4 par jump karne se 8 milta hai.

**Kyun ye example?** Isse dikhta hai ki super jump sabse zyada kahan kaam aata hai.

### Brute force

Har tile ke liye har pehle wale tile ko dekhkar dono tables bharo. 100000 tiles par ye karib 5 billion checks hain.

### Optimal

Har tile par do values rakho. Unused value pichhle k tiles ki sabse badi unused value leti hai. Used value do cheezon me se badi leti hai: pichhle k ki sabse badi used value, ya pehle ke kisi bhi tile ki sabse badi unused value, jahan se super jump shuru hota hai. Pehle do window maximum hain, ghatti values wali queues me. Teesra ek running maximum hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:arcade-tiles-one-super-jump-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: super jump ko used value se shuru hone dena, jisse wo kai baar chal jaata hai.

**Ek baar wali power ek extra state hai, aur kitni bhi lambi jump ek running maximum.**
