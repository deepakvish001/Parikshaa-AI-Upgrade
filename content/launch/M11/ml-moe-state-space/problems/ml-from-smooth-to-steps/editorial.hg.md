## Samasya

**State ki lagaataar equation ko ek kadam mein badlo, do alag rules se.**

```text
Input            Output
2                1.000000000 2.000000000
2 1 0.5 hold     0.367879441 1.896361676
0 -2             1.000000000 2.000000000
4                0.333333333 2.000000000
6
2 1 0.5 middle
0 -2
4
6
```

Rate 0 poori state rakhta hai aur step x B = 2 jodta hai. Rate -2 hold mein exp(-1) rakhta hai aur middle mein ek tihaai.

## Samasya samjho

- $\bar{a}_i$ batata hai purani state kitni bachti hai, $\bar{B}_{ij}$ batata hai input j kitna judta hai.
- Negative rate bhoolta hai, rate 0 hamesha yaad rakhta hai, positive rate badhta hai.
- Rate `B` ki ek row ka hai, isliye uska gain row ko multiply karta hai, column ko nahi.

> **Note:** Input sach mein poore kadam wahi rahe to hold exact hai. Middle sirf kareeb hai, par use exp nahi chahiye.

## Hal tak pahuncho

### Example 1: ek state, ek input

Rate -1, step 0.2, B = 5. Hold exp(-0.2) = 0.818731 rakhta hai aur 5 x (1 - 0.818731) / 1 = 0.906346 jodta hai. Middle 0.9 / 1.1 = 0.818182 rakhta hai aur 5 x 0.2 / 1.1 = 0.909091 jodta hai.

**Kyun ye example?** Kadam chhota hai, isliye dono rules lagbhag ek hain. Lambe kadam par wo alag ho jaate hain.

### Brute force

Ek ek state lo aur integral ki series $\Delta + a\Delta^2/2 + \dots$ jodo, jab tak terms gayab na ho jaayein. 0 ke paas ye sahi hai par har number par lagbhag 40 chhote steps leta hai.

### Optimal

exp(a s) ka 0 se step tak integral (exp(a step) - 1) / a hai. Upar ka hissa `expm1` se nikaalo, jo 0 ke paas digits bachata hai, aur jahan rate bilkul 0 hai wahan step khud rakho. Middle mein nayi state ko ek taraf lao: nayi x (1 - a step / 2) = purani x (1 + a step / 2) + step x push. Dono hisson ko bracket se divide karo. Phir (n, 1) shape wala gain `B` ko multiply karta hai.

## Code likho

Input padho, `to_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m) hai aur extra space O(n m) hai.

Aam galti: Sirf bilkul 0 wale rate ko jaanchna. 1e-13 par seedha formula crash nahi hota, chupchaap galat number deta hai.

**Jo cheez lagbhag 1 hai usme se 1 kabhi mat ghatao.**
