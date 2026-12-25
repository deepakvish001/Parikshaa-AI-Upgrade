## Samasya

**Shakha-shakha booths palto aur ek shakha me open booths ke groups gino.**

```text
Input     Output
5 5       1
11111     1
1 1 2 2   0
2 1       0
1 2
2 1
2 2
2 4
```

Paanchon booths ek group hain. Gaon 2 ki shakha palatne ke baad sirf 1 aur 3 open hain, to poore district me 1 group hai aur 2 ki shakha me koi nahi.

## Samasya samjho

- Flip shakha ke har booth ko badalta hai, sirf `v` ko nahi.
- Sawaal sirf shakha ke andar ke gaon aur sadkein ginta hai.
- Shut gaon groups ko tod dete hain.

> **Note:** `v` se uske parent wali sadak `v` ki shakha ke bahar hai.

## Hal tak pahuncho

### Example 1: teen gaon ki line

Gaon 1-2-3 line me, saare open: 3 booths aur 2 open sadkein se 3 - 2 = 1 group. Gaon 2 ki shakha palto: sirf 1 open, 1 booth aur 0 open sadak se 1 group.

**Kyun ye example?** 1 aur 2 ke beech ki sadak ka ek hi sira palta hai, to use dobara nikaalna padta hai.

### Brute force

Gaon-gaon palto aur gino. 50000 gaon par 50000 requests 2.5 billion steps hain.

### Optimal

Shakha ke open gaon ek forest banate hain, to groups = booths minus dono sire open wali sadkein. Gaon ko preorder me number do aur har sadak neeche wale gaon par rakho. Flip open aur shut booths, aur open aur shut sadkein badal deta hai, jo lazy segment tree kar deta hai. Sirf `v` ke upar wali sadak ka ek sira palta, to wahi ek leaf dobara nikaalo.

## Code likho

Input padho, `boothGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:branch-orders-flip-village-boo-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: `v` ke upar wali sadak ko aise palat dena jaise uska parent bhi palta ho.

**Forest me tukde = points minus links.**
