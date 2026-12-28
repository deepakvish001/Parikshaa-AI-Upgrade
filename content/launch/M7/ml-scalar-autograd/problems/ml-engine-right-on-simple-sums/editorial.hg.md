## Samasya

**Pata karo ki entry ek se zyada baar lagne par slopes galat kyun hain, aur engine ko har tape ke liye theek karo.**

```text
Input     Output
2         25.000000 10.000000
2         36.000000 24.000000 36.000000
leaf 5
mul 0 0
4
leaf 3
leaf 2
mul 0 1
mul 2 2
```

`x * x` ko 5 ke do hisse chahiye. Beech ki entry 6 ke khud se guna mein hisse 6 aur 6 hain, aur uske baad hi wo 12 aage push kar sakti hai.

## Samasya samjho

- Galtiyan do hain. Pehli ek hisse ko agle hisse se badal deti hai.
- Doosri uske peeche chhupi hai: beech ki entry har baar milne par push karti hai.
- Chains aur trees par dono nahi dikhtin, kyunki har entry ka ek hi child hota hai.

> **Note:** Pehli shikayat ki tarah zara sa hilakar milaane ke liye engine ki jaankari nahi chahiye. Kisi bhi slope code ka ye sabse achha pehla test hai.

## Hal tak pahuncho

### Example 1: do kadam mein marammat

`m` hai `x + x` jab `x` = 1, aur result `m * m` hai. `m` ke hisse 2 aur 2 hain, isliye uska slope 4 hai, aur `x` ko 4 + 4 = 8 milta hai. Sirf jodna theek karo to `m` do baar push karta hai aur `x` 16 par khatam hota hai.

**Kyun ye example?** Isme ek leaf bhi dohrayi gayi hai aur beech ki entry bhi, isliye dono galtiyan dikhti hain.

### Brute force

Har leaf ke liye alag se rates aage le jao. Ye hamesha sahi hai aur jaanchne ke liye achha, par 1,000 leaves wali 5,000 lines ko 5 million steps chahiye.

### Optimal

Teeno push mein `+=` likho. Phir stack aur set se wo list banao jisme har parent apne child se pehle hai, aur uske ant se push bulao. Entry tabhi aati hai jab usse bani har cheez ho chuki, isliye uska slope poora hai, aur wo ek baar push karti hai.

## Code likho

Ek `Entry` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Visit hui entries yaad rakhna par pehli mulaqat par hi push kar dena. Chhote aur lambe raaste wali entry tab doosra hissa aane se pehle push kar deti hai.

**Har hissa jodo, sabka intezaar karo, ek baar push karo.**
