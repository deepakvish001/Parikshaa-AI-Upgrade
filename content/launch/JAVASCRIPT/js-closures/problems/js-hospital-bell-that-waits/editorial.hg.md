## Samasya

**Har bed ke presses ke burst par ek baar bell kaise bajaoge, par pehle press ke tay time se der kabhi nahi?**

```text
Input     Output
10 25 7   15 1 2
0 p 1     55 1 4
5 p 1     0
30 p 1    end 2
38 p 1
46 p 1
54 p 1
60 n
```

0 aur 5 ke presses ek burst banate hain; 10 ms chup rehne par wo 15 par bajta hai. 30, 38, 46 aur 54 ke presses itne paas hain ki chuppi nahi hoti, isliye burst apni limit 55 par khatam hota hai.

## Samasya samjho

- `count` ek burst ka hota hai aur phir zero se shuru hota hai.
- Time program ka apna hai; tumhara code sirf timers maangta hai.
- Jo timer theek abhi due hai, wo press aane par chal chuka hota hai.

> **Note:** do alag deadlines burst khatam kar sakti hain, aur jo pehle aaye wo jeetti hai.

## Hal tak pahuncho

### Example 1: dono deadlines ke paas ka burst

Maano `wait` 6 aur `maxWait` 14 hai, aur presses 0, 4, 8 aur 12 par hain. Quiet deadline 6, 10, 14 aur 18 tak khisakti hai. Limit poore time 14 par rehti hai. Isliye bell 14 par count 4 ke saath bajti hai.

**Kyun ye example?** akeli quiet deadline 18 batati.

### Brute force

Har bed ka pehla press, aakhri press aur count rakho. Har line se pehle har deadline nikaalo aur due beds ko ring karo. Ye chalta hai, par tumhare code ko har tick par bulana padega, jo asli program nahi karta.

### Optimal

Closure bed se uske burst ka `Map` rakhta hai. Pehla press `maxWait` wala limit timer lagata hai. Har press purana quiet timer clear karke `wait` wala naya lagata hai. Dono timers ek hi function bulate hain, jo dono clear karta hai, bed hataata hai aur ring karta hai. Purane timers clear hote hain, isliye pehle wala burst baad wale ko nahi kaat sakta. `pending()` map ka size hai.

## Code likho

Input padho, `makeBell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * beds) hai aur extra space O(beds) hai.

Aam galti: poori bell ke liye ek hi timer variable rakhna, jisse beds ek doosre ke timers rok dete hain.

**Har burst apne timers ka maalik hai, aur jo burst khatam kare wahi sab saaf kare.**
