## Samasya

**Bookmarks ke peeche aakhri page tak jao, aise ki archive har text bilkul waisa padhe jaisa usne diya.**

```text
Input
1
{"q": "railway", "pages": [{"letters": [204, 198], "bookmark": "k7Qx"}, {"letters": [77], "bookmark": "m2Ra"}, {"letters": [31], "bookmark": null}]}

Output
{"calls": 3, "letters": [204, 198, 77, 31]}
```

Teen bookmark `k7Qx`, `m2Ra` aur `null` teen pages par le jaate hain, aur saade nishaanon ko koi dhyaan nahi chahiye.

## Samasya samjho

- Search text har address mein hota hai, sirf pehle mein nahi.
- `+`, `&`, `#`, `%` aur `=` ka address mein matlab hota hai, isliye wo jaise ke taise nahi likhe ja sakte.
- Sirf `null` export ko khatam karta hai; bookmark `0` nahi.

> **Note:** Bahut se bookmark Base64 hote hain, jiske aksharon mein `+` aur `/` hain. Isiliye aisa export chhote test mein chalta hai aur baad ke kisi page par fail hota hai.

## Hal tak pahuncho

### Example 1: bookmark `7+3%`

Address ke liye likha jaaye to `7%2B3%25`. Archive `%2B` ko `+` aur `%25` ko `%` banata hai, aur phir se `7+3%` padhta hai.

**Kyun ye example?** Ismein plus aur percent dono hain, jinhe zyada tar log waise hi chipka dete hain.

### Brute force

Saare jawab haath mein hote to encode karne ko kuch na hota. Client ke paas ek waqt mein ek hi jawab hota hai, isliye wapas bhejna har page par sahi hona chahiye.

### Optimal

Search text ko ek baar encode karke pehla address banao. Loop mein page lao, uski chitthiyan jodo, aur `null` par ruko. Warna bookmark ko bina kisi chhoot ke (`safe=""`) encode karke pehle address ke baad lagao. Ye mat jaancho ki "zaroorat" hai ya nahi: saade nishaan encode karne se badalte nahi.

## Code likho

Input padho, `export_letters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) per case, s signs of all pages hai aur extra space O(1) besides the answer hai.

Aam galti: Percent ko chhod dena kyunki bookmark encoded lagta hai. Archive ne `a%2Fb` diya to use wahi text chahiye, aur wo `a%252Fb` ban kar jaana chahiye.

**Bookmark tumhara nahi hai: use le jao, chhedo mat.**
