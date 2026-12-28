## Samasya

**Weights ko ek ke baad ek unki sabse achhi value par rakho, diye gaye sweeps tak, aur har sweep ke baad cost batao.**

```text
Input     Output
1         2.375000000 1.125000000
2 2 1 2   4.312500000 3.890625000
2 0
2 2
4 8
0 0
```

Sweep 1 ke baad weights 2.75 aur 0.75 hain. Sweep 2 mein pehla weight dekhta hai ki doosra ab madad kar raha hai, aur 2.375 par aa jaata hai. Cost 4.3125 se 3.890625 ho jaati hai.

## Samasya samjho

- Har weight doosron ki sabse nayi values dekhta hai.
- Error `2n` se divide hota hai, isliye products aur squared lengths `n` se divide hote hain.
- Zero wala column madad nahi kar sakta, isliye us par koi bhi weight sirf kharcha hai.

> **Note:** Cost kabhi nahi badhti, kyunki har update ek weight ki sabse achhi value chunta hai. Isliye costs ki list apne code ko jaanchne ka achha tareeka hai.

## Hal tak pahuncho

### Example 1: do rows

Column (1, 3), y = (2, 4), daam 1, start 5. Bacha hua (-3, -11) hai. Product -36 / 2 = -18 hai, aur 5 · 5 wapas jodne par 7. Daam ke baad 6, aur 6 / 5 = 1.2. Bacha hua column ke 3.8 guna se badalkar (0.8, 0.4) ho jaata hai.

**Kyun ye example?** Isme apna hissa wapas jodna dikhta hai, jiske bina weight -17 / 5 par kood jaata.

### Brute force

Har update ke liye `y - X w` phir se nikalo. 100 columns par har update 100,000 numbers chhoota hai, aur updates 200,000 hain.

### Optimal

`e = y - X w` saath rakho. Weight `j` ke bina bacha hua hai `e` plus apna column guna purana weight, isliye zaroori product hai `x_j · e / n` plus purana weight guna squared length by `n`. Ise daam jitna ghatao, divide karo, aur `e` ko column `j` guna badlaav se theek karo. Tab ek update ek column par do baar chalne jitna hai.

## Code likho

Input padho, `tune_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sweeps · n d) hai aur extra space O(n d) hai.

Aam galti: Saare weights ke liye sweep ki shuruaat wala bacha hua lena. Columns overlap karte hon to sab ek hi galti sudhaarte hain aur aage nikal jaate hain.

**Har update jis bache hue ko chhoota hai use theek bhi karta hai, isliye agla sach se shuru hota hai.**
