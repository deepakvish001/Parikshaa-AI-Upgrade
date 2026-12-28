## Samasya

**Ek hi values par centred aur shifted ruler ka mean squared error naapo aur batao kiska kam hai.**

```text
Input                      Output
1                          0.273333333 0.040000000 shifted
4 3
-2.000 5.000 2.400 1.000
```

Shifted ruler ka gap 1 hai aur sirf 2.4 mein 0.4 ka farq aata hai, isliye error 0.04 hai; 5/3 ka centred gap teen values mein chookta hai.

## Samasya samjho

- Centred ruler $2^b - 1$ nishaan use karta hai, taaki dono taraf barabar hon; shifted poore $2^b$ use karta hai.
- Dono ruler mein theek 0 par ek nishaan hai.
- Error squares ka mean hai, isliye ek bada farq kai chhote farq se bhaari padta hai.

> **Note:** Weights aam taur par 0 ke dono taraf barabar phaile hote hain aur unhe centred ruler milta hai. ReLU ke output kabhi negative nahi hote, isliye centred ruler un par aadhe nishaan barbaad karta.

## Hal tak pahuncho

### Example 1: chhote test ke marks

Values 0, 3 aur 6, 2 bits ke saath. Centred: nishaan sirf -6, 0 aur 6 hain, isliye 3 mein 3 ka farq hai aur error 9 / 3 = 3 hai. Shifted: nishaan 0, 2, 4 aur 6 hain, isliye 3 mein 1 ka farq hai aur error 1 / 3 hai.

**Kyun ye example?** Saari values 0 ke ek hi taraf hain, jahan dono ruler sabse zyada alag hote hain.

### Brute force

Values par loop chalao aur har ek ko dono ruler par round karo. Kharch usi order ka hai, par har step Python ka step hai.

### Optimal

Poore arrays ke saath kaam karo. Centred ruler ke liye bina sign ki sabse badi value lo, divide karo, round karo aur wapas multiply karo. Shifted ruler ke liye siron ko badha kar 0 andar lo, zero point round karo, code banao, clip karo aur wapas padho. Dono mean ko statement ke chhote margin ke saath compare karo.

## Code likho

Input padho, `two_rulers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Jahan bina sign ki sabse badi value chahiye wahan `x.max()` lena. -20 aur 3 jaisi values par ruler 3 par khatam ho jaata hai aur -20 ko kaat deta hai.

**Sabse achha ruler wo hai jiske nishaan wahan hon jahan data hai.**
