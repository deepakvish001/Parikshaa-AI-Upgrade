## Samasya

**Ek weight matrix ko sabke ek scale, har row ke scale aur har group ke scale se round karo, aur teeno mean squared errors compare karo.**

```text
Input                      Output
1                          0.620000000 0.245000000 0.020000000
2 4 3 2
9.000 3.000 6.000 1.600
3.000 1.000 1.000 -1.000
```

Row 1 ka 9 sab par scale 3 thop deta hai, aur row 2 ke 1 wale gayab ho jaate hain; apne scale ke saath row 2 bilkul sahi hai, aur groups 1.6 ka bhi zyada hissa bacha lete hain.

## Samasya samjho

- Har tareeke mein mean matrix ke saare numbers par hai, pattiyon par nahi.
- Group ek hi row ka hota hai; aakhri group chhota ho sakta hai.
- Zeros ki patti mein koi error nahi hai aur use scale ki zaroorat nahi.

> **Note:** Chhoti pattiyan muft nahi hain. Har scale bhi store hota hai: 32 weights ke group ka 16-bit scale har weight par aadha bit jodta hai.

## Hal tak pahuncho

### Example 1: do shelf

b = 2, g = 1 aur rows (8, 2) aur (1, 1) lo. Whole: scale 8, isliye 2, 1 aur 1 ban jaate hain 0 aur error (4 + 1 + 1) / 4 = 1.5 hai. Row: sirf 2 khota hai: 4 / 4 = 1. Group: har number ka apna scale hai: 0.

**Kyun ye example?** Do bits mein number ya bachta hai ya khota hai, isliye har scale ka asar saaf dikhta hai.

### Brute force

Matrix se lists kaato aur har patti par Python loop chalao. Steps ki ginti wahi hai, par har step dheema hai.

### Optimal

Ek helper likho jo har number ke liye bina sign ki sabse badi value leta ho, kisi bhi aise shape mein jo matrix par broadcast ho. Whole use ek number deta hai aur row `r` by 1 ka column. Groups ke liye columns ke har block ka maximum lo aur use block ki lambai jitna dohrao. Agar sabse badi value 0 ho to uski jagah 1 rakho.

## Code likho

Input padho, `three_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * c) hai aur extra space O(r * c) hai.

Aam galti: Groups ke errors ka average lena. Tab chhota aakhri group poore group jitna bhaari ho jaata hai.

**Scale saanjha hota hai, isliye use ek jaise size ke numbers mein hi baanto.**
