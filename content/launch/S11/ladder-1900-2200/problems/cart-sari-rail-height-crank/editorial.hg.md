## Samasya

**Stall 1 se stall n tak ki sabse kam mehnat nikalo jab har gali ko apni rail height chahiye.**

```text
Input       Output
4 4 3 1     22
1 2 4 10
2 3 4 14
3 4 2 14
1 3 30 14
```

Rail muft me 10 par shuru hoti hai, to pehli gali sirf 4 leti hai. Use 14 tak uthane me 4 guna 3, yaani 12 lagta hai. Agli do galiyan height 14 hi rakhti hain, to total 4 + 12 + 4 + 2 = 22 hai.

## Samasya samjho

- Pehli height muft hai.
- Uthane aur neeche karne ke daam alag hain.
- Ek stall par dobara aa sakte hain.

> **Note:** Stall tak sabse sasta raasta rail ko kharab height par chhod sakta hai, isliye har stall ki ek value kaafi nahi.

## Hal tak pahuncho

### Example 1: neeche jaane ka bhi daam hai

`up` 2 aur `down` 1 lo, gali 1-2 length 3 height 8 par aur 2-3 length 4 height 5 par. 8 se shuru karo, 3 chalo, 3 neeche karo (3), aur 4 chalo. Total 10 hai. Ulti disha, 3 se 1, me 3 uthana padta jo 6 hai, to total 13 hota.

**Kyun ye example?** Ek hi raaste ki dono dishaon ke total alag hain.

### Brute force

Har gali aur direction ki best mehnat rakho aur har agli gali try karo. Bheed wale stall par ye quadratic ho jaata hai.

### Optimal

Har stall aur wahan ki gali ki height ki jodi ka ek point banao. Har gali barabar height wale do points jodti hai. Ek stall par heights sort karo aur har ek ko agli se jodo, upar uthane ke daam se aur neeche karne ke daam se. Lamba badlav chhote steps ka jod hai, to daam sahi aata hai. Zyada se zyada `2m` points hain aur har point par kuch hi edges. Stall 1 ke saare points se distance 0 ke saath Dijkstra chalao.

## Code likho

Input padho, `cheapestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cart-sari-rail-height-crank-run]]

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: ek stall ki har do heights jodna, ya har stall ka sirf ek best arrival rakhna.

**Gap ke saath linear daam ko sorted padosiyon ke beech ke steps me tod sakte hain.**
