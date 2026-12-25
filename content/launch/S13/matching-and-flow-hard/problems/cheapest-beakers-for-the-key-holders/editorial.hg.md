## Samasya

**Kam se kam rupaye me beakers khareedo taaki har chemist ko un cupboards se kaafi mil jaaye jinhe wo khol sakta hai.**

```text
Input   Output
3 3     14
1 1 0
5 2 3
100 3
110 1
011 2
```

Akela cupboard 1 hi 2 se kam padta hai, aur wo sabse mehenga hai, to 5 rupaye wale 2 beakers se bacha nahi ja sakta. Teeno cupboards milkar 4 kam hain. Baaki 2 beakers sabse saste cupboard me 2 rupaye par aate hain. Kul 14.

## Samasya samjho

- Chemist apni chaabiyon wale saare cupboards ke beakers mila sakta hai.
- Naye beakers chaabi wale har chemist ke liye hain, sirf ek ke liye nahi.
- Kharch 32 bits se bada ho sakta hai.

> **Note:** Sirf 16 cupboards hain, to cupboards ke 65536 set bante hain. Itne sab dekhe ja sakte hain.

## Hal tak pahuncho

### Example 1: ameer padosi ke peeche chhupi kami

Cupboards A, B aur C lo jinke daam 9, 5 aur 1 hain, aur stock 9, 0 aur 0. Ek chemist sirf B kholta hai aur use 2 chahiye. Akele A me kami nahi. A aur B me milkar 2 ki zaroorat ke liye 9 beakers hain, to kami nahi. Par akela B 2 se kam hai. To A aur B ke andar 2 khareedne hi hain, B me. Kharch 10 hai.

**Kyun ye example?** Sirf poora group A aur B dekhne se kami nahi dikhti. Subset B use dikhata hai.

### Brute force

Khareedne ke saare tareeke aazmao aur har ek ko matching se jaancho. 5 cupboards aur 6 beakers me hi hazaaron tareeke hain, to asli limits par ye namumkin hai.

### Optimal

Kisi bhi set `S` ke andar kam se kam utna khareedna hai jitni sirf `S` wale chemists ki zaroorat hai, minus uska stock. Cupboards ko sabse mehenge se number do, aur `G[i]` ko pehle `i` ke subsets ki sabse badi kami maano. To wahan kam se kam `G[i]` beakers khareede jaate hain. Ye kamiyan supermodular hain, isliye ek hi khareed har `G[i]` ko theek poora karti hai: cupboard `i` ko `G[i] - G[i-1]` milte hain. Koi plan isse sasta nahi. Subset sums zarooratein `m · 2^m` steps me dete hain.

## Code likho

Input padho, `cheapestBeakers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-beakers-for-the-key-h-run]]

Time complexity O(k · m + m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: Pehle `i` cupboards ko sirf ek group ki tarah dekhna, unke saare subsets nahi.

**Sets ki kami batati hai ki kya khareedna hi hai, aur mehenge cupboards ko pehle dekhne se wo theek poori hoti hai.**
