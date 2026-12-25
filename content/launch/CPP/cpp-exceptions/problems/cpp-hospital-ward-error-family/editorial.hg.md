## Samasya

**Errors ka kaunsa parivaar aur kaunsa `admit` ward ke numbers sahi rakhta hai?**

```text
Input     Output
2 5 1 3   admitted 1 2 1
A 3 0     call donor 1 1 2 1
A 2 1     admitted 0 0 1
A 2 0
```

Teen aam units se pehla patient admit hota hai. Doosra 2 rare units maangta hai jabki stock mein 1 hai, to 1 kam hai aur beds 1 hi rehte hain. Teesre patient ko aakhri bed milta hai.

## Samasya samjho

- Checks ka order message tay karta hai.
- Fail hua admit kuch nahi badalta.

> **Note:** program `RareBlood` ko `NoBlood` se pehle pakadta hai, child ko parent se pehle.

## Hal tak pahuncho

### Example 1: rare blood ki kami

1 bed, 0 aam aur 2 rare units lo, aur 5 rare units ki request. Bed 0 ho jaata hai, stock 3 kam hai, to `RareBlood(3)` throw hota hai. `NoBlood` wala handler use pakad leta hai, kyunki `RareBlood` ek `NoBlood` hai. Bed wapas 1 hota hai aur wahi object aage udta hai. Program `call donor 3` print karta hai.

**Kyun ye example?** ek handler dono kami sambhalta hai aur type nahi khota.

### Brute force

Ward chhune se pehle sab check karo aur kai jagah se throw karo. Ek resource ke liye chalta hai, par jab steps doosri calls ke andar fail hon to pehle check nahi kar sakte, aur wapas karke rethrow karna padta hai.

### Optimal

`WardError` ko `runtime_error` se derive karo, `NoBed` aur `NoBlood` ko usse, aur `RareBlood` ko `NoBlood` se. `admit` mein pehle galat request roko, phir bed ki kami, phir bed lo. Blood wale step ko `try` mein rakho. `const NoBlood&` par bed lautao aur `throw;` likho. Stock check ke baad hi ghatta hai.

## Code likho

Input padho, `admit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `throw e;` likhna, jo naya `NoBlood` banata hai aur rare wala kho deta hai.

**Apna hissa wapas karo, phir `throw;` karke faisla caller par chhodo.**
