## Samasya

**Jab saare cards ek hi box ke hon, to bimaari aur faulty box ka chance nikalo, aur us doctor ka jawab bhi jo ye baat bhool jaata hai.**

```text
Input                 Output
1                     0.267441860 0.581395349 0.267441860
2 0.1 0.9 0.1 0.2 1   0.302347128 0.772081532 0.797626852
1 3
1 3
```

Teen positives achhe box aur bimaar patient se 0.05832, achhe box aur healthy se 0.00072, aur faulty box se 0.2 chance se aate hain. Bimaari ke paas 0.25904 mein se 0.05832 + 0.02 hai, yaani 0.302.

## Samasya samjho

- Faulty box bimaar aur healthy dono ko barabar chance se milta hai.
- Uske cards patient ke baare mein kuch nahi kehte, par cards ka pattern box ke baare mein bahut kehta hai.
- Ek card par dono doctor hamesha sehmat hote hain.

> **Note:** Usi box ke aur cards chance ko ek chhat se upar nahi le ja sakte. Naye box ka card le ja sakta hai.

## Hal tak pahuncho

### Example 1: atke hue cards wala camp

Prior 0.5, hit 0.8, wrong 0.4, bad 0.5, stuck 1 aur do positives lo. Achha box bimaar ko 0.25 · 0.64 = 0.16 aur healthy ko 0.25 · 0.16 = 0.04 deta hai; faulty box dono ko 0.25. Bimaari ke paas 0.70 mein se 0.41 = 0.586 hai.

**Kyun ye example?** Zyada weight faulty box mein hai, jo jawab ko wapas prior ki taraf kheenchta hai.

### Brute force

Chaaron kahaniyan exact fractions mein rakho aur card by card multiply karo. Das lakh cards par ye namumkin hai.

### Optimal

Kahani ke andar cards independent hain, isliye uska log chance do ginti guna do logs hai. Kahaniyon ko `logaddexp` se jodo, pehle patient ki har haalat ke liye achha aur faulty box, phir dono patients. Log minus infinity ho to 0 ginti kuch na jode.

## Code likho

Input padho, `one_box` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Pehle card ke chances ka average le lena. Averages ka product, products ka average nahi hota.

**Results mein kya saajha hai wo dhoondho, use fix karo, multiply karo, aur tabhi jodo.**
