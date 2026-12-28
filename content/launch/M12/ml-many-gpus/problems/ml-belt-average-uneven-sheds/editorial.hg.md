## Samasya

**Alag alag ginti ki kaam ki rows wale sheds ki reports aise jodo ki nateeja ek bade shed wale run ke barabar ho.**

```text
Input          Output
1              0.060000 11.643600
4 1 2 1 0.01
3 1
0.00
1.00 2.00 1
1.00 2.00 1
1.00 2.00 1
1.00 6.00 1
```

Shed 0 ki report -4 hai aur shed 1 ki -12. Rows ke hisaab se (3 · -4 + 1 · -12) / 4 = -6, jo weight ko 0.06 par le jaata hai. Toota hua program -8 leta hai.

## Samasya samjho

- Har report ek mean hai, isliye uske peeche ki rows ki ginti pehle hi kho chuki hai.
- Sirf `keep = 1` wali rows ginti mein hain, shed ko mili saari rows nahi.
- Print hone wala loss aakhri step ke baad ke weights ka hai.

> **Note:** Language models mein yahi galti padding ke saath dikhti hai: machines ke batch barabar hote hain, par asli words ki ginti alag.

## Hal tak pahuncho

### Example 1: do reports

Shed A mein 5 kaam ki rows hain aur report 2 hai. Shed B mein 1 kaam ki row hai aur report 8 hai. Chhah rows ka jod 5 · 2 + 1 · 8 = 18 hai, isliye judi hui value 3 hai. Seedha mean 5 kehta hai.

**Kyun ye example?** Ek akeli row ne seedhe mean ko 2 upar khiska diya, jabki wo data ka sirf chhatha hissa hai.

### Brute force

Saari kaam ki rows ek list mein rakho aur wahin train karo. Ye sahi hai, par saara data ek jagah chahiye, aur seedhe loops mein 100 · 10,000 · 8 = 8 million andar ke steps lagte hain.

### Optimal

Mean guna ginti ek sum hai, aur sums jode ja sakte hain. Har shed ko hissa `count / total` do, uske gradient ko is hisse se multiply karo aur jodo. Jis shed mein kaam ki row nahi, uska hissa 0 hai. Hisse ek baar nikaalo, har step mein aur phir loss ke liye bhi wahi lagao. Total 0 ho to saare hisse 0 hain aur kuch nahi hilta.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · d) hai aur extra space O(n · d) hai.

Aam galti: Khaali sheds ko hata kar baaki ka seedha mean lena. Ek row wala shed tab bhi sainkdon rows wale shed jitna hi zor se bolta hai.

**Sums aur ginti jodo, aur divide sirf ek baar ant mein karo.**
