## Samasya

**Har call ke liye `x` ke turant baad aane wala gaon batao, ya -1.**

```text
Input       Output
5           4 -1 9
5 9 2 7 4
3
9 2 7
```

Round ka kram 7 9 4 5 2 hai. To 9 ke baad 4, 2 aakhri hai, aur 7 ke baad 9.

## Samasya samjho

- Tree ke saare numbers alag hain.
- Kram hai left raasta, gaon, right raasta.
- Ek hi `x` baar-baar poochha ja sakta hai.

> **Note:** Calls ke beech tree nahi badalta, to kram ek baar ban sakta hai.

## Hal tak pahuncho

### Example 1: mod par teen gaon

`6 -1 9 8` lo. Kram 6, 8, 9 hai. 6 ke baad 8, 8 ke baad 9, aur 9 aakhri hai.

**Kyun ye example?** Post office wale gaon ke baad ka jawab right side me gehrai me hai, seedha right child nahi.

### Brute force

Har call par saare raaste chalo aur agli entry lo. 50000 gaon aur 50000 calls par ye karib 2.5 billion steps hai, bahut slow.

### Optimal

Inorder walk ka kram tay hai. Use ek baar banao, apne stack se, taaki lamba raasta bhi safe rahe. Phir har number ke liye list me uske baad wala number rakho, aakhri ke liye -1. Ab har call ek lookup hai. Kul kaam walk aur har call ka ek step hai.

## Code likho

Input padho, `nextVillages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:next-village-on-the-postman-ro-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: right child ko jawab de dena. Agla gaon right raaste ka sabse left wala hota hai, ya koi upar wala.

**Kram ek baar banao, phir bas dekho.**
