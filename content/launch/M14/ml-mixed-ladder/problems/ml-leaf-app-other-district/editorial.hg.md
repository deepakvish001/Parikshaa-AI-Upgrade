## Samasya

**Sirf app ke chances se seekho ki naye district mein har bimaari kitni aam hai, phir har patte ke liye sabse sasta spray chuno.**

```text
Input       Output
1           0.700000 0.300000
3 2 2 1     0 1 1
0.50 0.50   3.565657
0 10
2 0
0.9 0.1
0.6 0.4
0.6 0.4
```

Chances ke mean se rates 0.7 aur 0.3 milte hain; inke saath pehle patte ke liye spray 0 aur baaki do ke liye spray 1 behtar hai.

## Samasya samjho

- App ke chances mein ghar ke rates chhupe hain; wo sirf ghar par sahi hain.
- Har round app ki apni table ko theek karta hai, pichhli theek ki hui ko nahi.
- Spray expected nuksaan se chuna jaata hai, sabse likely bimaari se nahi.

> **Note:** Ye tabhi chalta hai jab ek bimaari dono districts mein ek jaisi dikhe. Agar patte hi alag dikhte hain, to rates badalne se app theek nahi hota.

## Hal tak pahuncho

### Example 1: ek shak wala patta

Ghar ke rates 0.2 aur 0.8, app 0.4 aur 0.6 kehta hai, naye rates 0.5 aur 0.5. Divide karne par 2 aur 0.75. 0.5 se multiply karne par 1 aur 0.375. Sum 1.375 hai, isliye chances 0.727 aur 0.273 hain.

**Kyun ye example?** Zyada likely bimaari badal jaati hai, jabki photo aur app wahi hain.

### Brute force

Har round ek ek patta lekar karo. 60,000 table entries aur 200 rounds par ye 12 million chhote steps hain, saade Python mein dheeme.

### Optimal

Chance rate guna photo ke bimaari se mel ke hisaab se chalta hai. Purane rates ek baar divide karke hatao aur mel ki wo table rakho. Ek round uske columns ko abhi ke guess se multiply karta hai, har row ko uske sum se divide karta hai aur columns ka mean leta hai. Ant mein nuksaan ke saath ek matrix product saare expected nuksaan de deta hai.

## Code likho

Input padho, `move_app` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · n · k + n · q · k) hai aur extra space O(n · k) hai.

Aam galti: Purane rates se divide karna bhool jaana. Tab ghar par aam bimaari ko uska bonus do baar milta hai.

**Purane rates nikaalo, naye daalo, aur naye kya hain ye patton se poochho.**
