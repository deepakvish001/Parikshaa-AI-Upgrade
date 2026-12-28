## Samasya

**Har channel ko uski apni stencil se filter karo, 0..6 mein kaato, har jagah channels milao, aur kaam ko aam layer se compare karo.**

```text
Input               Output
1                   1 2 1 2 1.00000000
1 2 1 3 2 1 2 1 0   9.0000 6.0000
1 2 5               -0.5000 4.0000
3 0 1
1 1
1 -1
1 2
0.5 -1
0 1
```

Mix se pehle channel 1 ka 7, 6 ban jaata hai aur channel 2 ka −1, 0 ban jaata hai, isliye doosri jagah 6 aur 4 deti hai.

## Samasya samjho

- Step 1 channels ki ginti wahi rakhta hai; sirf step 2 use badalta hai.
- Kaatna do steps ke beech mein hota hai. Uske bina ye jodi ek aam layer ki tarah likhi ja sakti thi.
- `share` mein height, width aur photos ki ginti kat jaati hai.

> **Note:** Bias ke bina weights ka share bhi yahi number hai, kyunki har weight har jagah ek baar lagta hai.

## Hal tak pahuncho

### Example 1: 32 se 64 channels ki layer

3 by 3 stencils ke saath ek jagah par dekhne mein 32 · 9 = 288 aur milane mein 32 · 64 = 2048 lagte hain, kul 2336. Aam layer ko 32 · 64 · 9 = 18432 chahiye. Share 0.1267 hai, lagbhag aathvaan hissa.

**Kyun ye example?** Isse dikhta hai ki ab kaam ka bada hissa milana hai, dekhna nahi.

### Brute force

Har jagah, channel aur stencil weight par loop chalao. Sabse bade case mein 11 million se zyada products hain, jinme plain Python ko kai seconds lagte hain.

### Optimal

Stencils ki har jagah (a, b) ke liye padded photos ka ek step wala slice lo aur channel c ko uske ek weight se multiply karo. Ye kh · kw slices jodo aur 0..6 mein kaato. Mix channel axis par ek sum hai, aur bias har output channel mein judta hai. Share (kh · kw + O) ko (O · kh · kw) se divide karne par milta hai.

## Code likho

Input padho, `thin_layer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N A B C (kh kw + O)) hai, poore arrays ke sums ke roop mein, aur extra space O(N C H W + N O A B) hai.

Aam galti: Step 1 mein channels par sum kar lena. Wo phir se aam layer hai, aur har stencil un rangon ko dekhti hai jo uske nahi hain.

**Pehle har channel ke andar dekho, phir channels ke beech milao: sizes ke ek product ki jagah do sums.**
