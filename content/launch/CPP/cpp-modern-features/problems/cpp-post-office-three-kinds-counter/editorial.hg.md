## Samasya

**Jo items chaar alag types mein se koi ek ho sakte hain, unka charge aur badlaav kaise karein?**

```text
Input          Output
3 5            119
L 21           53
P 600 1        53
M 250          10
total          returned 1
back 2
back 2
put 1 M 1000
fee 1
```

Teen charges hain: letter ka 9, fragile parcel ka 105 aur money order ka 5, to `total` 119 print karta hai. Tray 2 ko wapas bhejne par `Returned` bachta hai jiska due 53 hai.

## Samasya samjho

- Ek tray mein ek waqt par chaar types mein se ek hi hota hai.
- "Shuru hue" blocks matlab upar round karna: 21 grams ke do blocks of 20 hain.
- Returned item ko dobara wapas bhejne par wo phir aadha nahi hona chahiye.

> **Note:** 1000 bade money orders ka sum `int` mein nahi aata.

## Hal tak pahuncho

### Example 1: ek parcel wapas

Ek tray lo jisme 1001 grams ka parcel hai jo fragile nahi. 500 ke teen blocks shuru hue, to charge 120 hai. `back` tray ko `Returned{60}` bana deta hai. Doosra `back` `Returned` dekhta hai aur chhod deta hai, to charge 60 hi rehta hai.

**Kyun ye example?** isme upar round karna aur returned item ko bachane wala rule dono dikhte hain.

### Brute force

Ek struct mein type number aur grams, rupees aur due ke fields rakho, phir har function mein number par branch karo. Time wahi lagta hai, par money order ke grams padhne se kuch nahi rokta, aur naya kind kisi ek branch mein bhool sakte ho.

### Optimal

`std::variant` ek value rakhta hai aur uska type yaad rakhta hai. `std::visit` us type ko dekh kar visitor ka matching `operator()` call karta hai, isliye `Fee` mein chaar chhote overloads kaafi hain. Ek bhi chhoot jaaye to program compile nahi hota. `sendBack` pehle `holds_alternative<Returned>` poochhta hai, warna visit se mile charge se naya `Returned` banata hai; use tray mein assign karne se variant ka type badal jaata hai.

## Code likho

Ek `Fee` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `grams / 20` likhna, jo sirf poore blocks ka charge leta hai; `(grams + 19) / 20` likho.

**Type variant ko yaad rakhne do, aur visitor har type ko ek baar sambhale.**
