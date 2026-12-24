## Samasya

**Darwaze tak kam se kam moves batao jab rider sirf seedha ja sakta hai ya right mud sakta hai.**

```text
Input   Output
2 3     2
S.D
...
```

Darwaza shop ke right me do cells door hai aur beech me road khula hai, to do seedhe moves kaafi hain.

## Samasya samjho

- Pichhle move ki direction cell jitni hi zaroori hai.
- Pehla move apni marzi ka hai.
- Ek hi cell do baar paar ho sakta hai, alag headings ke saath.

> **Note:** Teen right turns ek left turn ka kaam karte hain, par tabhi jab mod ke aas paas jagah ho.

## Hal tak pahuncho

### Example 1: ek left turn jise badalna padta hai

Socho rider right ja raha tha aur ab upar jana hai. Ye left turn hai. Khuli jagah me wo ek baar aur right jaye, right mud kar neeche, right mud kar left, aur right mud kar upar ja sakta hai. Isme zyada moves aur khali cells lagte hain.

**Kyun ye example?** Isse dikhta hai ki ek cell ek se zyada headings ke saath chahiye, isliye har cell par ek visited mark galat hai.

### Brute force

Har cell aur heading ke best moves rakho aur sabko tab tak update karo jab tak kuch na badle. Lambe ghumavdaar road par ek pass khabar thoda hi aage le jata hai, to hazaron passes lagte hain.

### Optimal

Har state ko cell aur heading ka jode banao. Zyada se zyada 4 guna r guna c states hain. Chaar pehle moves queue me daalo. Kisi state se sirf seedha aur right hai, yani heading `d` aur `(d + 1) % 4`. Breadth-first search states ko moves ke kram me deta hai, to `D` par pehla state hi jawab hai. Queue khali ho jaye to -1 lautao.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-route-without-left-turns-run]]

Time complexity O(r·c) hai aur extra space O(r·c) hai.

Aam galti: sirf cell ko visited mark karna. Doosri direction se baad me aana kho jata hai.

**Jab agla kadam aane ke tareeke par nirbhar ho, to use state me rakho.**
