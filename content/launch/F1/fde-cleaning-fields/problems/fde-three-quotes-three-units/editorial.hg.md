## Samasya

**Units kuch bhi hon, wo quote dhoondo jiska per kilogram exact daam sabse kam hai.**

```text
Input
1
{"quotes": [{"supplier": "Asha Traders", "pack": "500 g", "price": "₹62.50"}, {"supplier": "City Pharma", "pack": "1.5Kgs", "price": "Rs 190"}, {"supplier": "Nila Supplies", "pack": "250gm", "price": "3100 paise"}]}

Output
{"paise_per_kg": 12400, "supplier": "Nila Supplies"}
```

Poore units mein quotes hain: 500 g ke 6250 paise, 1500 g ke 19000 aur 250 g ke 3100, aur aakhri sabse sasta hai.

## Samasya samjho

- Sabse chhote units, grams aur paise, har number ko poora bana dete hain.
- `12.5` rupees yaani 1250 paise: dot ke baad ke digits ko daayein taraf zeros se bharo.
- Round karna dikhane ke liye hai, chunne ke liye kabhi nahi.

> **Note:** Saaf ki hui table khareedne wale ko wapas bhejo, un units ke saath jo tumne samjhe. Jis supplier ka matlab das ka box tha, wo wahan dikh jaayega.

## Hal tak pahuncho

### Example 1: `0.3 kg` ka `Rs 4.2`, aur `200 g` ka `285 paise`

Pehla 300 g aur 420 paise hai, doosra 200 g aur 285 paise. Tirchha guna: `420 * 200` 84000 hai aur `285 * 300` 85500. Pehla sasta hai: 1400 paise per kilogram.

**Kyun ye example?** Dono mein dot ke baad ke digits mein jaal hai, aur daam paas paas hain.

### Brute force

Text ko exact fractions mein badlo, saare daam sort karo aur pehla lo. Sahi hai aur dheema, par q chhota hai.

### Optimal

Ek helper text mein zeros jod kar dot khiska deta hai, isliye float aata hi nahi. Phir ek hi chakkar paise aur grams ka sabse achha joda rakhta hai aur sakht `<` se tirchha milata hai, jisse barabari mein pehla quote bachta hai.

## Code likho

Input padho, `best_quote` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) per purchase hai aur extra space O(1) hai.

Aam galti: Ye dekhna ki unit `g` par khatam hota hai ya nahi. Har `kg` hota hai, isliye kilogram gram ban jaata hai.

**Pehle units badlo, poore numbers mein, aur uske baad hi milao.**
