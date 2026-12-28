## Samasya

**Wo table bharo jo har naye station ko har purane se diye rule se compare karti hai, tezi se aur bina kisi rbf value ke 1 se upar gaye.**

```text
Input                      Output
2                          1.0000000000e+01 4.0000000000e+00 2.5000000000e+01
2 3 2 poly 0.5000 1.00 2   1.2000000000e+01 1.6000000000e+01 1.6000000000e+01
2.00 0.00                  5.6766764162e-01 1.0000000000e+00 1.3533528324e-01
1.00 1.00                  above 0
1.00 5.00
0.00 2.00
4.00 2.00
1 2 1 rbf 0.5000 0.00 1
3.00
3.00
5.00
```

Station (2, 0) ke dot products purano ke saath 2, 0 aur 8 hain; har ek ka aadha plus 1, phir square, 4, 1 aur 25 deta hai.

## Samasya samjho

- Table mein har naye station ki ek row aur har purane ka ek column hai; wo aksar square nahi hoti.
- `poly` mein `gamma` sirf dot product ko chhoota hai, `c` ko kabhi nahi.
- Do barabar stations par `rbf` mein theek 1 aana chahiye.

> **Note:** 1 se zara sa upar ki value be-nuksaan lagti hai. Agle steps 2 - 2k ka root jaisi cheezein lete hain, aur tab wo nan ban jaati hai.

## Hal tak pahuncho

### Example 1: do stations

a = (1, 2) aur b = (3, 1) lo. Squared lengths 5 aur 10 hain aur dot product 5, isliye squared distance 5 + 10 - 10 = 5. Seedhe: 4 + 1 = 5. Gamma 0.2 ke saath likeness exp(-1) = 0.367879 hai.

**Kyun ye example?** Dono tareeke itne chhote hain ki haath se check ho jaate hain.

### Brute force

Saare jodon aur readings par chalo. 7.5 million jode aur 8 readings par ye Python mein 60 million steps hain, bahut dheema.

### Optimal

`A @ B.T` mein saare dot products hain. `poly` ke liye yahi lagbhag jawab hai. `rbf` ke liye square kholo: a ki length ka square, plus b ki length ka square, minus product ka dugna. `A` ki lengths column ban kar aur `B` ki row ban kar khadi hoti hain, aur broadcasting unhe jod deta hai. Phir har negative value 0 banti hai, aur uske baad hi exponential aata hai.

## Code likho

Input padho, `likeness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m d) hai aur extra space O(n m) hai.

Aam galti: Ye maan lena ki khula form barabar rows par 0 hi dega. 1000 ke paas ki readings par wo zara sa negative number de sakta hai.

**Ek matrix product saare jode compare karta hai; 0 ka farsh rounding ko theek karta hai.**
