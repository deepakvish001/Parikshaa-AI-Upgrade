## Samasya

**Jo class paise, digits aur codes bolti hai uske upar rupaye aur shabdon wala `pay` do.**

```text
Input            Output
6                paid
shop tea 300     no-money
pay tea o1 125   bad-amount
pay tea o2 200   paid
pay tea o3 0     300
pay tea o2 175
collected tea
```

125 pay ho jaata hai, 200 bache hue se zyada hai, 0 adapter se bahar hi nahi jaata, aur 175 aa jaata hai. Sum mein wahi do hain jo paid hue.

## Samasya samjho

- Caller rupaye deta hai aur ek shabd paata hai. Use code ya aage ke zero kabhi nahi dikhte.
- `91` ka matlab hai kuch nahi hua, isliye phir poochna surakshit hai.
- Jo code kisi ne list mein nahi likha, use bhi shabd banna hai: `failed`.

> **Note:** Yahan adapter sirf naam nahi badalta. Wo unit, roop, values ka kram aur jawab bhi badalta hai.

## Hal tak pahuncho

### Example 1: school ki canteen

Gateway ek baar busy hai. 40 ke saath `pay` `00004000` bhejta hai, `91` sunta hai, phir bhejta hai aur `00` sunta hai. Shabd `paid` hai aur `collected()` 40 hai. Wahi order phir aaye to `94`, shabd `already-paid`, aur sum 40 hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki calls ki ginti aur sum do alag cheezein hain.

### Brute force

Dukaan ka har hissa khud `doTxn` call kare. Tab digits, teen koshishein aur code list kai baar likhi jaati hain, aur unme se koi ek zero bhool jaata hai.

### Optimal

Pehle galat rakam ko mana karo. 8 digits ek baar banao, jab tak code `91` hai teen tak call karo, `00` par jodo, aur code ko table mein dekho, baaki sab ke liye `failed`. Sum object ka field hai, isliye har shop ka apna hai.

```text
   the shop -------> «interface» Payments
                     pay(order, rupees)
                     collected()
                          ^
                          |
                    GatewayPayments
                          |  holds one
                          v
                     OldGateway
                     doTxn("00012500", order) -> "00", "51", ...
```

## Code likho

Ek `GatewayPayments` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a payment hai aur extra space O(1) hai.

Aam galti: Anjaan code ko waise ka waisa lauta dena. Imaandaar lagta hai, par ab har caller ko purani class phir jaanni padegi.

**Purani class ka koi shabd uske adapter ke paar nahi jaana chahiye.**
