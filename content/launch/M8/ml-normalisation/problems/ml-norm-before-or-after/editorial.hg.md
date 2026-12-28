## Samasya

**Blocks ke ek hi dher ko har branch se pehle aur har jod ke baad level karke chalao, aur naapo ki input ka kitna hissa pahunchta hai.**

```text
Input            Output
2                0.29770058 0.18566333 0.89310175 1.09571746 0.55698999 1.29964331
1 2 1 1 0.01     0.39999780 0.33331667 0.99999200 0.99995000
3.0 1.0          1.33319262 1.33321482 -0.99991113 -0.99991111
1.0
0.0
0.0 2.0
2 1 1 2 0.0001
2.0
-1.0
1.0
0.5
-1.0
0.25
```

"Baad mein" (3, 1) mein (0, 6) jodta hai aur (3, 7) ko uske size 5.386 se divide karta hai, isliye share 0.186 hai. "Pehle" sirf 2.68 jodta hai, kyunki branch ne level ki hui row dekhi, aur zyada bachata hai.

## Samasya samjho

- Har row ka apna size hai; rows kabhi nahi miltin.
- "Pehle" mein aakhri block ke baad ek extra levelling hai.
- Share mein sirf sadak par baithi levellings ginti hain.

> **Note:** Yahi sadak gradients ko wapas le jaati hai. Isiliye sadak par norm wale gehre dher ko learning rate ka sambhla hua warm-up chahiye, aur branch mein norm walon ko aksar nahi.

## Hal tak pahuncho

### Example 1: chaar blocks ki sadak

Maano har branch sadak se right angle par size 1 ki cheez jodti hai, aur row size 1 se shuru hoti hai. "Baad mein": har sum ka size 1.414 hai, isliye 4 blocks ke baad share 1 / 4 = 0.25. "Pehle": sadak size 2.236 tak badhti hai aur share 1 / 2.236 = 0.447 hai.

**Kyun ye example?** Numbers gol hain aur product ke saamne dheere badhta root dikhta hai.

### Brute force

Har row ko har block se number dar number guzaro. Sahi hai, par 2000 rows aur 12 blocks par ye karodon dheeme steps hain.

### Optimal

Rows ki table do matrix products se block paar karti hai. Do tables aur shares ka ek array rakho. Pehli table ko branch ke andar level karo, doosri ko sum ke baad, aur wahan mile sizes se shares ko divide karo.

## Code likho

Input padho, `run_both` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · L · d · h) hai aur extra space O(n · d) hai.

Aam galti: "Pehle" ki aakhri levelling bhool jaana, ya uski branches ke andar ke sizes share mein daal dena.

**Jo sadak par baitha hai wo har block par input ko chhoota hai; jo branch mein baitha hai wo nahi.**
