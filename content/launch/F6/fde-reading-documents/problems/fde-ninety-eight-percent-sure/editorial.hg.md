## Samasya

**Jaanche hue jawabon se har field ke liye tay karo ki model kitna pakka hona chahiye, aur batao ki insaan ko ab bhi kya jaanchna hai.**

```text
Input
1
{"limit": 250, "least": 2, "history": [{"field": "tariff_code", "sure": 96, "right": false}, {"field": "tariff_code", "sure": 98, "right": false}, {"field": "tariff_code", "sure": 97, "right": false}, {"field": "invoice_no", "sure": 70, "right": true}, {"field": "invoice_no", "sure": 82, "right": true}], "papers": [{"id": "P-1", "fields": {"tariff_code": {"value": "8481.80", "sure": 99}, "invoice_no": {"value": "LX-20", "sure": 70}}}, {"id": "P-2", "fields": {"invoice_no": {"value": "LX-21", "sure": 69}, "port": {"value": "Mundra", "sure": 100}}}]}

Output
{"bars": {"invoice_no": 70, "tariff_code": null}, "check": {"P-1": ["tariff_code"], "P-2": ["invoice_no", "port"]}}
```

Invoice numbers ke liye model ka 70 tariff codes ke liye uske 96 se zyada keemti hai. Bina history wala field kabhi bina jaanche nahi jaata.

## Samasya samjho

- Bar field ka hota hai, model ka nahi.
- `least` kismat se bachata hai: ek sahi jawab kuch saabit nahi karta.
- Khaali value hamesha jaanchi jaati hai, kyunki history un values ki hai jo maujood thi.

> **Note:** Neecha bar matlab clerks ka kam kaam, isliye sabse neeche wala jo chale wahi liya jaata hai. Model ya prompt badle to history naye sire se shuru hoti hai.

## Hal tak pahuncho

### Example 1: shuru mein galti wala field

Entries hain 99 galat, 95 sahi, 90 sahi, 85 sahi, aur limit 250 hai. 99 se upar sab galat, 95 se upar aadhe, 90 se upar ek tihaai, 85 se upar ek chauthaai. Sirf aakhri chalta hai, isliye bar 85 hai.

**Kyun ye example?** Isme dikhta hai ki upar ki kharab shuruaat se talaash khatam nahi hoti.

### Brute force

Har sure value ke liye uske barabar ya upar ki saari entries phir se gino. Hazaar jaanche jawab aur kai values hon to wahi ginti baar baar hoti hai.

### Optimal

Field ki entries sabse bade sure se neeche sort karo. Do counters, saari aur galat, kaafi hain. Har sure value ki aakhri entry ke baad dono rules jaancho, aur sahi hon to is value ko bar likh lo. Jo aakhir mein likha gaya wahi sabse neeche hai.

## Code likho

Input padho, `plan_review` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h log h + p) per case, h entries and p fields in the papers hai aur extra space O(h) hai.

Aam galti: Pehli hi fail hone wali sure value par ruk jaana. Galat ka hissa neeche jaate hue seedha nahi chalta.

**Bharosa naapa jaata hai, har field ka alag, us se jo insaanon ne jaancha hai.**
