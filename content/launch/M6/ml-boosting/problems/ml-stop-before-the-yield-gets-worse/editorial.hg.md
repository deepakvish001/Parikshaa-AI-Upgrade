## Samasya

**Har error curve par chalo, wo round dhoondho jahan patience khatam hota hai, aur batao kya rakha, kya barbaad hua aur kya chhoota.**

```text
Input                   Output
1                       2 4 2 2.000000000
2 6 2 0.1               5 6 1 0.000000000
5 4 3.95 3.92 3 2
nan 6 5.5 inf 5.3 5.3
```

Run 1 mein round 2 ka error 4 aakhri asli gain hai. Do chhoti giravatein patience 2 ko khatam kar deti hain, aur baad mein 2 tak ki giravat kabhi dikhti nahi.

## Samasya samjho

- Chhoti giravat ko pichhle counted error se compare karte hain, pichhle round se nahi.
- Kharab round ek intezaar lagata hai, jaise bina gain wala koi bhi round.
- `missed` batata hai ki patience bahut chhota tha ya nahi.

> **Note:** Rakha jaane wala model best round ka hai. Asli projects ki aam galti hai rukne tak ke saare trees rakh lena.

## Hal tak pahuncho

### Example 1: ek chhota run

Errors 8, 6, 5.9, 5.7, 6.2, gain 0.2 aur patience 2. Round 1 aur 2 count hote hain. 5.9 sirf 0.1 kam hai: intezaar 1. 5.7, 6 se 0.3 kam hai: count, intezaar 0. 6.2: intezaar 1. Log khatam: best 4, stop 5, wasted 1, missed 0.

**Kyun ye example?** Round 4 sirf isliye count hota hai kyunki use 6 se compare kiya, 5.9 se nahi.

### Brute force

Har run ko alag se simple conditions ke saath padho. Kaam utna hi hai, par har number par ek dheema Python step lagta hai.

### Optimal

Har run ke teen numbers rakho: pichhla counted error, uska round, aur intezaar. Error ko infinity se shuru karo, taaki pehla finite error apne aap count ho. Har round mein un runs ka ek mask banao jo chal rahe hain, jinka error finite hai aur jo kaafi gire hain. Usse teeno arrays set karo, phir jin runs ka intezaar patience tak pahuncha unhe rok do. Row ka sabse chhota error ant mein nikalta hai, kharab values ki jagah infinity rakh kar.

## Code likho

Input padho, `read_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K R) hai aur extra space O(K R) hai.

Aam galti: Har chhoti giravat par yaad rakha error kam kar dena. Tab dheemi par lagataar giravat kabhi count nahi hoti, aur run seekhte seekhte hi ruk jaata hai.

**Aakhri asli gain yaad rakho, intezaar gino, aur trees usi gain tak rakho.**
