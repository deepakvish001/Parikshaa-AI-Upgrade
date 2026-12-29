## Samasya

**Wo field padho jo kai naamon ke neeche ho sakta hai, us din tak jab sirf sabse naya naam ginta hai.**

```text
Input
1
{"fields": [{"field": "net_weight", "names": ["Wt", "Net Wt", "Net Weight"], "old_until": "2026-06-30", "number": true}], "day": "2026-06-01", "rows": [{"Wt": "4.5"}, {"Net Weight": " 18.2"}, {"Net Wt": "9.1", "Net Weight": "9.1"}, {"Metal": "gold"}]}

Output
{"conflicts": [], "late": [], "old_names": ["Net Wt", "Wt"], "rows": [{"net_weight": "4.5", "row": 1}, {"net_weight": "18.2", "row": 2}, {"net_weight": "9.1", "row": 3}, {"net_weight": null, "row": 4}]}
```

Chaaron rows load hoti hain. Teen ko weight kisi na kisi naam ke neeche milta hai, chauthi mein kahin nahi hai. Jo do purane naam kaam mein aaye, wo bataye jaate hain.

## Samasya samjho

- Bhara hua cell ginta hai, sirf maujood column nahi.
- Do naam sehmat hon to koi dikkat nahi; sambhal kar chalne wale karkhane dono bhejte hain.
- `old_names` batata hai ki purane naam sach mein kab hat sakte hain: jab ye list khaali rehne lage.

> **Note:** Aakhri din na ho to purane naam hamesha rehte hain, aur har naye engineer ko teeno seekhne padte hain.

## Hal tak pahuncho

### Example 1: bichhiya ka karkhana, `Size` aur `Ring Size`

June ke ant tak dono padhe jaate hain. Row 1 mein `Size` 14 hai aur `Ring Size` khaali: value 14 hai. Row 2 mein 14 aur 14.0 hain: sehmat hain, aur 14.0 rehta hai. Row 3 mein 14 aur 16: conflict.

**Kyun ye example?** Isme badlaav ki teeno haalat hain: sirf purana, dono ek jaise, aur dono par alag.

### Brute force

Sheet par ek chakkar purane naamon ka, ek conflicts ka jisme har do cells milte hain, ek late rows ka aur ek baaki ka. Bharosa karna aasaan hai, par padhne ko chaar guna hai.

### Optimal

Har row aur field ke bhare hue naam purane se naye tak likho. Purane wale note karo. Aakhri din ke baad sirf sabse naya rakho. Jo bacha use set mein daalo, number ho to number ki tarah. Ek se zyada member matlab conflict. Warna aakhri text hi value hai.

## Code likho

Input padho, `read_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows · names) per case hai aur extra space O(rows · fields) hai.

Aam galti: Sabse naye naam ko chup chaap jeetne dena. Mahino tak sahi chalta hai, phir koi karkhana purana column dhyaan se bharta hai aur naye mein kal ki sheet copy kar deta hai.

**Badlaav ke dauraan dono naam bolte hain, aur ek doosre ko kaatein to faisla insaan karta hai.**
