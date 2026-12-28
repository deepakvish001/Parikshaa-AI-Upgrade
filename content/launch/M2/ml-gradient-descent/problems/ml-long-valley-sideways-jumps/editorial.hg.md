## Samasya

**Gino ki descent ghaati ke paar kitni baar koodta hai, aur wo step size aur units dhoondho jo use tez banayein.**

```text
Input      Output
1          4 0.200000000 0.800000000 0.384615385
2 0.15 4
1 9
2 0
5 1
1 0.5
```

Khadi axis par ek step doori ka -0.35 hissa chhodta hai, isliye 4 steps mein 4 baar taraf badalti hai, jabki sapaat axis ek hi taraf dheere dheere utarti hai.

## Samasya samjho

- `jumps` alag alag axes ginta hai: ek step mein do axes koodein to 2 judte hain.
- `best_step` na `s` par, na `k` par, na shuruaat par depend karta hai.
- `scaled_factor` 0 ke paas ho to nayi units ne ghaati ko gol bana diya.

> **Note:** Isi wajah se training se pehle features ko ek scale par laate hain: kaam unit ka badlaav karta hai, koi chaalaak step nahi.

## Hal tak pahuncho

### Example 1: do axes wali chhoti ghaati

Curvatures 2 aur 6. Step 0.25 par numbers 1 - 0.5 = 0.5 aur 1 - 1.5 = -0.5 hain: dono factors 0.5. Step 0.3 par 0.4 aur -0.8, step 0.2 par 0.6 aur -0.2. Dono bure hain, isliye 0.25 best hai, aur wo 2 / 8 ke barabar hai.

**Kyun ye example?** Isse dikhta hai ki step ko kisi bhi taraf badlo, ek axis ka fayda aur doosri ka nuksaan hota hai.

### Brute force

Har axis par har step chalo. Ek billion steps aur 20,000 axes ke saath ye kabhi khatam nahi hota, aur raaste mein dooriyan overflow ya gayab ho jaati hain.

### Optimal

Axis $i$ par slope $a_i (w_i - b_i)$ hai, isliye step doori ko $1 - s a_i$ se guna karta hai. 0 se neeche matlab har step par jump, jab tak doori 0 na ho. Sabse bada factor sabse chhoti curvature $m$ ya sabse badi $L$ se aata hai; $1 - s m$ ko $s L - 1$ ke barabar rakhne par $s = 2 / (m + L)$ aur factor $(L - m) / (L + m)$ milta hai. $w_i = c_i u_i$ rakhne par curvature $a_i c_i^2$ ban jaati hai, aur wahi formula chalta hai.

## Code likho

Input padho, `valley_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) hai aur extra space O(d) hai.

Aam galti: Curvature ko $c_i$ se sirf ek baar guna karna. Unit slope aur step ki lambai dono ko badalti hai.

**Sabse khadi aur sabse sapaat curvature ka ratio speed tay karta hai, aur behtar units us ratio ko badalti hain.**
