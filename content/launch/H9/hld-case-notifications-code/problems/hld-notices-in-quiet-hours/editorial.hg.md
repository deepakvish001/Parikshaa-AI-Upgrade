## Samasya

**Har run par tay karo ki ruke hue messages me se kaunse jaate hain, kaunse rukte hain aur kaunse drop hote hain.**

```text
Input                     Output
11                        m1 queued
1 5                       m2 queued
choose ravi on 1320 420   m3 queued
take 1300 m1 asha offer   m4 queued
take 1300 m2 ravi offer   run 1330
take 1300 m3 asha offer   m1 sent A
take 1310 m4 ravi otp     m4 dropped late
run 1330 2                m1 repeat
choose asha off 0 0       run 1850
take 1335 m1 asha offer   m3 dropped off
run 1850 9                run 1860
run 1860 9                m2 sent A
```

1330 par sirf `m1` ja sakta hai: `m4` late hai, Ravi ka quiet time hai, aur Asha ko uska 1 offer mil chuka. Phir wo offers band karti hai, isliye `m3` 1850 par drop hota hai, aur `m2` 1860 par jaata hai, jab Ravi ki raat khatam hai.

## Samasya samjho

- Repeat matlab wahi `id`, chahe pehle message ka kuch bhi hua ho.
- Rukna aur drop hona alag hain: quiet time, bhara hua cap aur fail hue providers message ko sirf rokte hain.
- Room deliveries ginta hai, jaanch nahi.

> **Note:** Jo OTP koi samay par deliver nahi kar saka, wo drop hota hai. Der se aaya code apne maalik ko sirf uljhata hai.

## Hal tak pahuncho

### Example 1: cap jise failure ko chhoona nahi chahiye

`cap` 1 lo. User `u` ke offers `x` aur `y` hain, 50 par liye gaye. 60 par dono providers band hain: `x` ki koshish fail hoti hai aur wo rukta hai. 61 par A wapas hai. `u` ki ginti ab bhi 0 hai, isliye `x` jaata hai aur ginti 1 ho jaati hai. `y` agle din tak rukta hai.

**Kyun ye example?** Fail hui koshish gin li jaati to `u` ko is din kuch nahi milta, jabki us tak koi offer pahuncha hi nahi.

### Brute force

Aaj tak liye gaye saare messages ek table me aur saari deliveries ek log me rakho. Har run table par chalta hai aur log me ginta hai. 1500 lines par ye phir bhi tez hai, par bank laakhon messages leta hai, aur table kabhi chhoti nahi hoti.

### Optimal

Sirf ruke hue messages rakho, do lists me, taaki OTP kabhi campaign ke peeche na khada ho. Har jaanch ek shabd lautati hai: jao, ruko ya drop karne ki wajah. Run rukne walon ki nayi list banata hai, purane kram me. Pasand ek dictionary me rehti hai jo run me padhi jaati hai, aur ginti user aur din ki jodi ki hoti hai, isliye naya din apne aap 0 se shuru hota hai. Ginti tabhi badhti hai jab `send` ne `True` kaha ho.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(waiting messages) per run hai aur extra space O(messages taken) hai.

Aam galti: Pasand ko `take` me jaanchna. Ye kifayati lagta hai, kyunki bina chaahe offers queue me aate hi nahi. Par campaign ghanton rukta hai, aur jo us beech offers band karta hai use phir bhi ek mil jaata hai.

**Message ke rukne tak jo badal sakta hai, use nikalte waqt jaancho.**
