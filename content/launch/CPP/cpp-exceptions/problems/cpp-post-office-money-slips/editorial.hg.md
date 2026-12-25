## Samasya

**Type ki hui line ko number mein kaise badle aur theek theek jaane ki galti kya thi?**

```text
Input   Output
4       ok 250
250     ok -40
-40     extra 2
75rs    no number
abc     total 210
```

`stoi` 250 aur -40 ko poora padhta hai. `75rs` mein wo do characters ke baad rukta hai, to do bachte hain. `abc` mein shuru mein koi digit nahi milta aur wo throw karta hai.

## Samasya samjho

- Number se pehle ke spaces `stoi` chhod deta hai, baad ke spaces bache reh jaate hain.
- Reject hui slip total mein kuch nahi jodti.

> **Note:** ant ke junk par `stoi` fail nahi hota; tumhe poochhna padta hai ki wo kahan ruka.

## Hal tak pahuncho

### Example 1: digits ke baad junk

Line `-8kg` lo. `stoi` minus aur 8 padhta hai, `k` par rukta hai. Wo -8 return karta hai aur `used` ko 2 rakhta hai. Length 4 hai, to do characters bache, aur jawab `extra 2` hai. Total nahi badalta.

**Kyun ye example?** position na dekhe to slip -8 maan li jaati.

### Brute force

Haath se parse karo: spaces chhodo, sign padho, phir int ki limit check karte hue digit jodo. Chalta hai, par overflow ke test aasani se galat ho jaate hain, khaaskar sabse chhote int ke liye.

### Optimal

`try` ke andar `stoi(slip, &used)` call karo. Padhne ko digit na ho to wo `invalid_argument` throw karta hai, aur digits se `int` ke bahar ka number bane to `out_of_range`, isliye do handlers do messages dete hain. Return ho jaaye to `used` ko `slip.size()` se compare karo. Total `long long` hai kyunki kai badi slips int ki limit paar kar deti hain.

## Code likho

Input padho, `readSlip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: `used` padhe bina value par bharosa karna, jisse `75rs` 75 gina jaata hai.

**`stoi` ke saath hamesha dekho ki wo kahan ruka.**
