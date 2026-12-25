## Samasya

**Kuch arguments ko naam se dena zaroori kaise karein, aur bina list kiye naam wale arguments kaise lein?**

```text
Input                                 Output
3                                     ravi Pune 0
ok ravi 0                             meena Agra 0 gate=4 floor=2
ok meena 3 gate=4 city=Agra floor=2   refused
bad ravi Agra
```

Pehli call sirf name deti hai, to Pune aur 0 lagte hain. Doosri city aur do extras naam se deti hai. Teesri city bina naam ke deti hai aur refuse hoti hai.

## Samasya samjho

- `city` aur `cod` asli parameters hain jinki usual values hain.
- Baaki har naam wali value extra hai, diye gaye order mein print hoti hai.

> **Note:** error tumhe khud raise nahi karna; Python sirf header se hi deta hai.

## Hal tak pahuncho

### Example 1: ek extra wala ek label

`label("om", wing="B", cod=30)` call karo. `om` se `name` bharta hai. `cod` ek parameter se match karta hai, to 30 banta hai. `wing` kisi se match nahi karta, to `extras` mein jaata hai. `city` nahi di, to Pune rehta hai. String `om Pune 30 wing=B` hai.

**Kyun ye example?** dikhta hai ki har tarah ka naam wala argument kahan jaata hai.

### Brute force

Sab ke liye `*args` aur `**kwargs` le kar ginti aur naam haath se check kar sakte ho aur `TypeError` khud raise kar sakte ho. Chalta hai, par lamba hai, aur ek check bhoole to galat call chupchaap accept ho jaati hai.

### Optimal

`def label(name, *, city="Pune", cod=0, **extras)` mein akela star positional parameters khatam karta hai, to doosri positional value `TypeError` hai. `city` ya `cod` naam wale arguments unhe bharte hain. Baaki sab dict `extras` mein jaate hain, jo call ka order rakhta hai. Words ki list banao aur space se jodo.

## Code likho

Input padho, `label` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total words) hai aur extra space O(1) extra per call hai.

Aam galti: akele `*` ki jagah `*rest` likhna, jo faltu value chupchaap nigal leta hai.

**Akela star naam maangta hai, aur do stars naye naam accept karte hain.**
