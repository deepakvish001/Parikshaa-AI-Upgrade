## Samasya

**Length `L` ke `k`-th alag pattern ki pehli jagah dhoondho.**

```text
Input   Output
5 5     1
cabca   2
1 3     1
2 1     3
2 3     -1
3 2
2 4
```

`cabca` ke drawer 2 me `ab`, `bc`, `ca` hain. Card 3 `ca` hai, aur uski sabse baayi jagah bead 1 se shuru hoti hai. Card 4 nahi hai, to wo jawab -1 hai.

## Samasya samjho

- Repeat hone wale patterns ka ek hi card hai, to drawer me `n - L + 1` se bahut kam cards ho sakte hain.
- Jawab jagah hai, pattern nahi: patterns bahut lambe ho sakte hain.
- `L` se chhote suffixes ka drawer `L` me koi card nahi.

> **Note:** Requests ko `L` se sort kar sakte ho, kyunki unke beech kuch badalta nahi.

## Hal tak pahuncho

### Example 1: ek alag bead wali strand

`zzyz` lo. Depth 1 par tree me edges `y` aur `z` hain. Depth 2 par jao. Node `z` depth 1 par khatam hota hai, to wo nikalta hai aur uske children `zy` aur `zz` aate hain. `yz` wali edge chalti rehti hai. Drawer ab `yz`, `zy`, `zz` hai.

**Kyun ye example?** Ek node ki jagah uske children aate hain, baaki waise hi rehte hain.

### Brute force

Har request ke liye length `L` ki saari windows jodo aur sort karo. Lambi windows me ye arabon letters copy karta hai.

### Optimal

Suffix tree me length `L` ka har alag pattern depth `L` par theek ek edge kaat-ta hai. Nodes ko preorder me number do, children letter ke hisaab se: tab kati hui edges alphabetical order me hain. `L` ko upar sweep karo. Jab kisi node ki depth paar ho, use nikaalo aur children daalo. Har node ek baar andar aur ek baar bahar jaata hai. Preorder par Fenwick tree `k`-th node deta hai, aur uske subtree ki sabse chhoti shuruaat jawab hai.

## Code likho

Input padho, `findCards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pattern-drawer-first-place-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: suffix khatam hone ke baad bhi leaf ko tree me chhod dena. Phir wo har lambe drawer me card gina jaata hai.

**Length ko sweep karo aur sorting tree order par chhod do.**
