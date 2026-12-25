## Samasya

**Wo words print karo jo list ke do ya zyada doosre words se bante hain.**

```text
Input       Output
7           2
clap        clapboard
board       spotlight
clapboard
spot
light
spotlight
lights
```

`clapboard` toot kar `clap` aur `board` banta hai, aur `spotlight` `spot` aur `light`. Aur koi word poora nahi tootta.

## Samasya samjho

- Tukdon ko poora word dhakna hai, kuch bacha nahi rehna chahiye.
- Tukda repeat ho sakta hai, par word khud apna tukda nahi hai.
- Output input ka order rakhta hai.

> **Note:** Tukda hamesha word se chhota hota hai, isliye jaanchne se pehle koi word hatane ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek lamba pehla tukda jo dhokha deta hai

`red`, `redcar`, `carpet` aur `redcarpet` lo. Aakhri word me shuru me `redcar` baithta hai, par `pet` list me nahi. `red` bhi baithta hai, aur phir `carpet` word poora kar deta hai. To wo stitch hota hai.

**Kyun ye example?** Sabse lamba tukda turant chunna yahan fail hota hai, isliye ek se zyada cut khule rakhne padte hain.

### Brute force

Har word ke liye har prefix length aur har pichhla cut try karo, aur tukde ko set me dekho. Jawab sahi hai, par har cut ke jode ke liye nayi substring banti hai.

### Optimal

Saare words trie me rakho. Ek word ke liye table peeche se bharo. Position `i` good hai agar `i` se trie par chalte hue kisi list word ka ant good position par mile, aur wo tukda poora word na ho. Aakhri letter ke baad wali position good hai. Dead position false rehti hai aur dobara nahi khangali jaati, isliye har word ka kharch uski length guna sabse lambe word se zyada nahi.

## Code likho

Input padho, `joinedNames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-banner-names-made-of-o-run]]

Time complexity O(S · L) hai aur extra space O(S · 26) hai.

Aam galti: greedy cut karna, ya fail ho chuki position se dobara search karna, jo ek hi letter wale inputs par exponential ho jaata hai.

**Kaun si cut positions dead hain ye yaad rakho, aur har position sirf ek baar hal hogi.**
