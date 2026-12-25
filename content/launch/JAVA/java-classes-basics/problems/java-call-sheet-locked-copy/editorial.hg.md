## Samasya

**Arrays idhar udhar ja rahe hon to class apna total limit ke andar kaise rakhe?**

```text
Input    Output
2 10 4   yes 5 10
4 5      5 10
1 1 5    5 10
2 1 9    no 5 9
3 2 9    5 5
4 2 7    4 5
```

Scene 1 ko 5 karne se total 10 hota hai, theek limit. `plan` aur lautaye array mein likhna sheet ko nahi dikhta. Doosri sheet ke apne 4 aur 5 hain aur wo 7 mana karti hai.

## Samasya samjho

- Operations `2` aur `3` bahar se sheet ke andar pahunchne ki koshish hain.
- Do sheets ek hi array se banti hain.
- Sirf `private` variable ko bachata hai, jis array ko wo point karta hai use nahi.

> **Note:** check mein purane minutes hata kar total lena hai.

## Hal tak pahuncho

### Example 1: khula peeche ka darwaza

Maano sheet caller ka array `plan` = {2, 3} hi rakhti hai, limit 6 aur total 5. Caller `plan[0] = 50` likhta hai. Koi method call nahi hua, phir bhi sheet mein ab 53 minute hain jabki rakha hua total 5 hi kehta hai. Constructor mein `plan.clone()` ho to wo likhna alag array mein jaata hai.

**Kyun ye example?** isse dikhta hai ki private field bhi shared ho sakta hai.

### Brute force

Main program mein do lists rakho aur har change se pehle ek ka sum nikaalo. Output sahi hai, par rule us data se bahar rehta hai jise bachana hai, aur koi bhi line use bhool sakti hai.

### Optimal

`minutes.clone()` rakho, aur `minutes()` se `scenes.clone()` return karo. `int` elements ke liye shallow copy poori copy hai. Sum ek field mein rakho: `change` `long` mein `sum - scenes[i] + m` nikaalta hai, limit paar ho to mana karta hai, warna dono store karta hai. Phir bahar ka koi code rule nahi tod sakta.

## Code likho

Ek `CallSheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: field private hai isliye `this.scenes = minutes;` likh dena.

**Badalne wali cheez ko darwaze par copy karo, andar aate bhi aur bahar jaate bhi.**
