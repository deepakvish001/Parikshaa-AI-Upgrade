## Samasya

**b rupaye me sabse zyada joy nikaalo jab v tak ke kharche wali ek activity free ho sakti hai.**

```text
Input   Output
4 5 4   12
5 6
4 5
3 4
2 3
```

Voucher kharcha 4 wali activity par lagta hai, aur 5 rupaye kharcha 3 aur 2 ke liye dete hain.

## Samasya samjho

- Voucher ek hi activity par lagta hai, aadhi par nahi.
- v se mehengi activity ka poora paisa dena padta hai.
- Budget 0 ho sakta hai, tab sirf voucher madad karta hai.

> **Note:** State: dekhi activities, kharch paisa, aur voucher gaya ya nahi. Transition: chhodo, paise do, ya voucher lagao. Base case: bina activity joy 0.

## Hal tak pahuncho

### Example 1: chhota sa trip

b = 3, v = 2 aur activities (kharcha 3, joy 5), (kharcha 2, joy 4), (kharcha 1, joy 1): pehli ke paise dekar doosri par voucher lagao to 9 milta hai. Ye baaki plans se behtar hai.

**Kyun ye example?** Free wali choice sabse mehengi activity nahi hai, kyunki voucher v se upar nahi pahunchta.

### Brute force

Har activity ke teen choices se 3 ki power 200 plans bante hain, jo bahut zyada hain.

### Optimal

Paise par do arrays rakho: ek jinme voucher nahi laga, doosra jinme lag chuka. Kisi activity ke liye used plan ya to used plan se paise dekar aata hai, ya usi paise wale plain plan se jab kharcha v tak ho. Plain plan sirf paise dekar aata hai. Paise bade se chhote chalo taaki ek activity do baar na gine. Ye lagbhag bees lakh steps hain.

## Code likho

Input padho, `bestJoy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:holiday-voucher-one-free-run]]

Time complexity O(n · b) hai aur extra space O(b) hai.

Aam galti: pehle se tay karna ki kaunsi activity free hogi, ya arrays aise update karna ki ek activity do baar lag jaaye.

**Ek baar wali power bas state ka ek aur bit hai.**
