## Samasya

**Tape ke aakhri number ka gradient nikaalo, har given array ke hisaab se.**

```text
Input       Output
1           27.000000
5           18.000000
given 1 3   9.000000
given 1 2
mul 0 1
add 2 0
mul 3 0
```

Pehla number `mul` mein, `add` mein aur aakhri `mul` mein use hota hai. Teeno uses mil kar 18 dete hain.

## Samasya samjho

- Ek step kai baar use ho sakta hai, ek hi step mein do baar bhi.
- Length 1 wala number doosre array ki har entry ke liye ek baar use hota hai.
- Jo given array output tak nahi pahunchta, use bhi zeros ki ek line milti hai.

> **Note:** Bade deep learning libraries andar se aise hi chalte hain: aage jaate hue tape likhte hain aur phir use ulta chalate hain.

## Hal tak pahuncho

### Example 1: ek number teen baar use

Maano x = 2, y = x·x = 4 aur L = y + x = 6. L ka gradient 1 hai. `add` y ko 1 aur x ko 1 deta hai. Phir `mul` apni dono jagah ke liye x ko 1·2 deta hai. Kul x ke paas 1 + 2 + 2 = 5 hai, aur sach mein 2x + 1 = 5.

**Kyun ye example?** Number x se output tak ek chhota aur ek lamba raasta hai, aur dono ginne padte hain.

### Brute force

Har given entry ke liye tape ek baar chalao aur uska asar aage le jao. 60,000 entries aur do million results par ye bahut dheema hai.

### Optimal

Tape ek baar chalao aur results rakho. Aakhri step ko gradient 1 do. Phir aakhri step se pehle tak chalo: har step apne gradient ko apne local slope se multiply karke apne operands mein jodta hai. Agar operand phaila tha, to entries ka sum jodo. Jis step ko koi gradient nahi mila, use chhod do.

## Code likho

Input padho, `tape_gradients` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C), C the lengths of all results together hai aur extra space O(C) hai.

Aam galti: `=` se naya hissa purane ke upar likh dena. Ye har seedhi chain par chalta hai aur jaise hi ek result do baar use ho, galat ho jaata hai.

**Ek baar wapas chalo, aur har use apna hissa jodta hai.**
