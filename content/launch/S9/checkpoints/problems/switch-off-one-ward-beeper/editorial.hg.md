## Samasya

**Wo ek machine batao jise hatane par saare intervals ka lcm sabse bade number se divide hota hai.**

```text
Input      Output
4          4 11
8 6 3 11
```

8, 6, 3 aur 11 ka lcm 264 hai. 2 ka cube sirf 8 ke paas hai, aur prime 11 sirf 11 ke paas, to matter sirf inhi machines ka hai.

## Samasya samjho

- `L` saare intervals ka lcm hai aur usme hazaron digits ho sakte hain.
- Humein `L` khud nahi chahiye, sirf wo factor jisse wo chhota hota hai.
- Wo factor `a[i]` ko divide karta hai, to chhota hai.

> **Note:** Lcm har prime ke liye saare numbers me sabse bada exponent leta hai. Primes ek doosre par asar nahi karte.

## Hal tak pahuncho

### Example 1: ek shared prime

12, 4 aur 5 lo. Prime 2 ka sabse bada exponent 2 do machines ke paas hai, to kisi ko fayda nahi. Prime 3 sirf 12 me hai, to use 3 milta hai. Prime 5 sirf teesri machine ko 5 deta hai. Jawab machine 3, value 5.

**Kyun ye example?** Isse dikhta hai ki badi power bekaar hai agar kisi aur ke paas bhi ho.

### Brute force

Har machine ke bina lcm nikaalo. Ye `n` bade numbers ke `n` lcm hain, bahut slow.

### Optimal

Sabse badi value tak smallest prime factor ki table banao, to har number kuch hi steps me tootta hai. Har prime ke liye sabse bada aur doosra sabse bada exponent rakho, barabar values ko do ginte hue. Doosre pass me jis number ka exponent sabse bade ke barabar hai, use dono ke antar jitni `p` ki power milti hai; top shared ho to antar zero hai. Sabse bade product wali pehli machine lo.

## Code likho

Input padho, `bestSwitch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:switch-off-one-ward-beeper-run]]

Time complexity O(A log log A + n log A), A is the largest value hai aur extra space O(A + n) hai.

Aam galti: poori power `p^e` gin lena, ya shared top power ko hatane layak samajhna.

**Lcm ke sawaal exponents me socho, aur har prime ke best do rakho.**
