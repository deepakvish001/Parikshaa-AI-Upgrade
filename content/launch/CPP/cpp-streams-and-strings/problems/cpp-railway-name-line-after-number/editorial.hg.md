## Samasya

**Number ke turant baad aane wali poori line kaise padhein?**

```text
Input        Output
2            12 [Asha Verma] 10
12           7 [Ravi] 4
Asha Verma   empty 0
7
Ravi
```

Pehle passenger ki seat `12` aur line `Asha Verma` hai, space samet das characters. Doosre ki seat `7` aur `Ravi`. Kuch khaali nahi, isliye aakhri line `empty 0` hai.

## Samasya samjho

- Naam poori line hai, ek word nahi.
- Shuru ke spaces aur khaali line yahan asli data hain.

> **Note:** `>>` aur `getline` newline ke saath alag bartav karte hain.

## Hal tak pahuncho

### Example 1: peeche chhoota newline

Input lo `25`, newline, `Sunil Jha`. `in >> seat` `25` leta hai aur newline se theek pehle ruk jaata hai. Ab `getline` ko turant newline milta hai aur wo khaali string deta hai. Agar pehle us newline tak sab ignore kar dein, to `getline` `S` se shuru karke `Sunil Jha` deta hai.

**Kyun ye example?** purane program ka khaali naam seat line ka bina padha hua ant tha.

### Brute force

Poora input lines ki list mein padho aur har passenger ke liye do lines lo. Chalta hai, par function ko stream milta hai aur use usme se sirf ek passenger lena hai.

### Optimal

Seat `>>` se padho. Phir `in.ignore` ko bahut badi ginti aur `'\n'` ke saath call karo, jo seat line ka bacha hissa newline samet phenk deta hai. Phir ek `getline` naam ko waisa hi padhta hai jaisa type hua, saare spaces ke saath, line khaali ho tab bhi.

## Code likho

Input padho, `readPassenger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(length of one name) hai.

Aam galti: `getline(in >> ws, name)` lagana. Aam case theek ho jaata hai, par `ws` har space aur newline kha jaata hai, to shuru ke spaces gayab ho jaate hain aur khaali naam agla seat number nigal leta hai.

**`>>` ke baad agli line padhne se pehle ye line khatam karo.**
