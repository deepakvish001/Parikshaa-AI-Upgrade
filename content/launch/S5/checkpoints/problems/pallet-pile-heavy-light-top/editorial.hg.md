## Samasya

**Aisa dher chalao jo top, sabse bhaari ya sabse halka pallet de sake, aur har weight batao.**

```text
Input   Output
8       9 2 9 5
put 5
put 9
put 2
put 9
heavy
light
top
top
```

Dono 9 barabar hain aur heavy upar wala leta hai. light 2 leta hai, top bacha hua 9, aur aakhri top 5.

## Samasya samjho

- `put` upar jodta hai aur kuch print nahi karta.
- Beech se nikaalne par baaki ka kram wahi rehta hai.
- Tie me heavy top wala leta hai aur light bottom wala.

> **Note:** Pallet ka arrival number batata hai ki do me se kaun upar hai, kyunki kram kabhi nahi badalta.

## Hal tak pahuncho

### Example 1: ek removal jo purani entry chhod jaata hai

Put 3, phir put 7. heavy 7 leta hai, par uska number stack par abhi bhi hai. Agla top pehle us mare hue number ko hatata hai, phir 3 leta hai.

**Kyun ye example?** Isse dikhta hai ki kisi structure me wo pallets bhi ho sakte hain jo ja chuke hain.

### Brute force

Ek list rakho aur har heavy ya light ke liye use search karo. 25000 pallets aur 25000 searches me ye 6 · 10^8 se zyada steps hain.

### Optimal

Pallets ko aane ke kram me number do. Har number stack par aur weight phir number se ordered do heaps me daalo. Nikaalne ke liye sahi structure dekho, gone mark wale numbers hatao, pehla zinda lo aur mark karo. Har number har structure se zyada se zyada ek baar hatta hai, to total O(q log q) hai. Alag ginti ki zarurat nahi: stack saaf karne ke baad khaali stack matlab khaali dher.

## Code likho

Input padho, `palletPile` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pallet-pile-heavy-light-top-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: kai mari entries ho sakti hain, tab bhi `if` se sirf ek hatana.

**Jab kai structures me wahi items hon, to lazy delete karo aur sirf top saaf karo.**
