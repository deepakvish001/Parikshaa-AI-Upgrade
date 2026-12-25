## Samasya

**Parent ek method sabko kaise de aur phir bhi har child se do aur methods likhwaye?**

```text
Input     Output
3         Letter 10
L 30 0    Parcel 67
P 700 1   refused
BASE
```

Chitthi ko 20 gram ke do block chahiye. Parcel 500 gram aur ek block hai, aur registered hai. Aakhri line parent banane ki koshish karti hai aur refuse hoti hai.

## Samasya samjho

- `slip` ek hi baar, parent mein likha hai, aur wo methods call karta hai jo sirf children ke paas hain.
- Teeno koshishein dekhti hain ki error kab aata hai: object bante waqt, baad mein nahi.

> **Note:** 20 ya 500 gram ka poora multiple naya block shuru nahi karta.

## Hal tak pahuncho

### Example 1: bhaari parcel

1200 gram ka registered parcel lo. Pehle 500 gram ke 40. Agle 500 se ek block shuru hota hai aur bache 200 se ek aur, to charge 60. `slip` `kind()` poochta hai, `Parcel` milta hai, `charge()` poochta hai, 17 jodta hai aur `Parcel 77` deta hai.

**Kyun ye example?** parent ke `slip` ne registering kar di, bina jaane ki child kaunsa hai.

### Brute force

Classes chhod do: query ke letter par if lagao aur koshishon par `refused` print karo. Output yahi aata hai, par har naye kind ke liye wo chain badalni padti hai, aur adhoore kind ko koi nahi rokta.

### Optimal

`Mailpiece` ko `ABC` ka child banao aur `kind` aur `charge` ke upar `@abstractmethod` lagao. Python har class ke missing methods ki list rakhta hai, aur list khali na ho to object banane se mana karta hai. `slip` normal method hai: wo `self.kind()` aur `self.charge()` call karta hai, aur Python child wale chunta hai. Upar round karna `(w + 19) // 20` hai.

## Code likho

Ek `Mailpiece` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: parent mein `raise NotImplementedError` likhna. Tab parent aur adhoora child bina shikayat ban jaate hain, aur error sirf tab dikhta hai jab missing method call ho.

**Abstract method ek vaada hai jise Python object bante waqt check karta hai.**
