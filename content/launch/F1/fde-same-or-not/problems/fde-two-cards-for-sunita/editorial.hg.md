## Samasya

**Kai copies se ek card banao, har field us rule se jo us par jamta hai.**

```text
Input
1
{"copies": [{"id": "shop-12", "updated": "2026-02-10", "name": "Sunita Devi", "phone": "9820012345", "email": null, "since": "2024-06-01", "may_message": true}, {"id": "camp-7", "updated": "2026-05-02", "name": "S. Devi", "phone": "9000011111", "email": null, "since": "2026-05-02", "may_message": null}]}

Output
{"email": null, "from": {"email": null, "name": "shop-12", "phone": "camp-7"}, "may_message": true, "name": "Sunita Devi", "phone": "9000011111", "since": "2024-06-01"}
```

Phone naye camp card se aata hai, name aur pehli visit purane shop card se.

## Samasya samjho

- Khaali text nayi jaankari nahi hai. Matlab bas itna hai ki kisi ne kuch type nahi kiya.
- "Sabse naya" un cards mein poochha jaata hai jinme is ek field ki value hai.
- `from` se shop mahino baad bhi bata sakti hai ki "ye number kisne diya?"

> **Note:** Consent baaki fields jaisa nahi hai. Ek card bhi na kahe to message bhejna shikayat ko bulaana hai, chahe doosra card kitna bhi naya ho.

## Hal tak pahuncho

### Example 1: teen cards, teen jeetne wale

Card a sabse naya hai aur usme phone hai par name `U.` hai. Card b purana hai aur email sirf usi mein hai. Card c mein date nahi hai par name `Usha Kale` hai. Result a ka phone, b ka email aur c ka name leta hai.

**Kyun ye example?** Koi ek card kaafi achha nahi tha, isliye ek ko rakhne se hamesha kuch khota.

### Brute force

Har field ke liye har card lo aur poochho ki koi doosra use haraata hai ya nahi. 12 cards par ye jaldi hota hai, par barabari ka rule kai jagah likhna padta hai aur aasaani se galat hota hai.

### Optimal

Ek helper likho jo value ko bina spaces ke padhta hai. Har field ke liye pehle bina value wale cards hatao, phir field ki apni key se sabse bada lo: date, ya name ke liye lambai aur date. Jo maximum barabar walon mein pehla deta hai, usse barabari ka rule muft milta hai.

## Code likho

Input padho, `merge_cards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per case hai aur extra space O(c) hai.

Aam galti: Sirf `None` dekhna. Sheets khaali cell ke liye khaali text bhejti hain, isliye sabse naya card achhe phone ko mita deta hai.

**Field by field faisla karo, aur yaad rakho ki har value kahan se aayi.**
