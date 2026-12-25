## Samasya

**s ke wo tukde gino jo p hain, ya paas-paas ki do letters ek baar swap karke p ban jaate hain.**

```text
Input    Output
rbgbrg   2
brg
```

Pehle sample me sirf shuru aur aakhir ke tukde chalte hain, isliye jawab 2 hai.

## Samasya samjho

- Tukde me theek utni jhandiyan hain jitni p me.
- Swap hone wali do jhandiyan paas-paas honi chahiye.
- Ek start ek hi baar ginta hai.

> **Note:** Swap tukde ke andar hota hai. Bahar ki jhandiyan madad nahi kar sakti.

## Hal tak pahuncho

### Example 1: beech ka swap aur door ka swap

p = "lamp" lo. Tukda "lmap" pehli baar doosri jhandi par alag hota hai. Agli do letters m aur a hain, jo p ki a aur m ulti hain, aur aakhri letter milta hai, to ye chalta hai. Tukda "paml" dono siron par alag hai, jo paas-paas nahi hain, to ye nahi chalta.

**Kyun ye example?** Isse dikhta hai ki sirf pehla fark tay karta hai ki swap kahan ho sakta hai.

### Brute force

Har start par p se aur ek swap wale har word se milao. Kharch |s| guna |p| ke square jitna badhta hai.

### Optimal

Maano left se a letters milti hain aur right se b. a poori length ho to tukda barabar hai. Warna swap position a se hi shuru hoga, kyunki pehle ka swap mili hui letters bigaad dega, jab tak wo ek jaisi na hon, aur tab wo kuch badalta hi nahi. To check karo ki do letters ulti hain aur b bache hue m-a-2 places cover karta hai. p, separator aur s par Z-function saare a ek saath deta hai. Ulte words par wahi saare b deta hai.

## Code likho

Input padho, `countPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bunting-window-one-neighbour-s-run]]

Time complexity O(|s| + |p|) hai aur extra space O(|s| + |p|) hai.

Aam galti: Kisi bhi do jagahon ka swap maan lena, ya swap wale jode ke baad ki letters check na karna.

**Jab ek chhota badlaav allowed ho, to dono siron se match karo aur sirf beech ka gap dekho.**
