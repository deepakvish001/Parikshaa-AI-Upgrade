## Samasya

**Haath se type kiye register ki kaunsi rows sahi hain, aur baaki har row kyun refuse hui?**

```text
Input            Output
4                row 2: empty owner
A1,Meena,20,15   row 3: bad price
A2,,5,10         row 4: repeated stall
A3,Sunil,4,0     total 300
A1,Ravi,2,2
```

Row 1 sahi hai, `20 * 15 = 300` judta hai. Row 2 mein owner khaali hai, row 3 mein price 0 hai, aur row 4 `A1` use karti hai jo row 1 ke paas pehle se hai.

## Samasya samjho

- Khaali row skip hoti hai par uska number rehta hai, isliye aage ke numbers nahi khisakte.
- Sirf accepted rows stall book karti hain.
- `"a,,,".split(",")` khaali fields rakhta hai, isliye ginti sahi aati hai.

> **Note:** `int()` `+5` aur `007` le leta hai.

## Hal tak pahuncho

### Example 1: refuse hui row se khaali raha stall

`C4,Asha,two,8` lo aur phir `C4,Asha,2,8`. Pehli row mein chaaron fields bhari hain, par `int("two")` fail hota hai, to `bad items` se refuse hoti hai aur `C4` store nahi hota. Doosri row har check paas karti hai, 16 jodti hai, aur ab jaakar `C4` book hota hai.

**Kyun ye example?** set checks ke baad bharna hai, pehle nahi.

### Brute force

Row ke saare possible reasons nikaalo, pehla rakho, aur usi stall ko accepted rows ki list mein dhundo. Sahi hai, par ye search har row ke liye 3000 rows tak chalti hai, aur saare reasons jama karna bekaar kaam hai.

### Optimal

`read_row` likho jo diye order mein check kare aur turant `ValueError(reason)` raise kare. Ek chhota helper text ko number banata hai aur uski kam se kam value check karta hai, to dono number fields use share karti hain. Set `seen` "stall liya ja chuka?" ka jawab turant deta hai, aur stall sabse aakhri step mein judta hai. Loop error pakad kar row number ke saath reason likhta hai.

## Code likho

Input padho, `load_register` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(n) hai.

Aam galti: numbers check hone se pehle stall set mein daal dena, to refuse hui row sahi row ko rok deti hai.

**Pehle poora validate karo, stored data uske baad hi badlo.**
