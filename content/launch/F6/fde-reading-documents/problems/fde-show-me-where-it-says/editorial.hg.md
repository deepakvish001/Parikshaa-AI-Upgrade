## Samasya

**Columns wale page par har field ki value dhoondho aur batao ki wo theek kahan hai.**

```text
Input
1
{"labels": {"invoice_no": ["Invoice No", "Inv. No."], "date": ["Date"], "total": ["Total", "Amount Due"]}, "lines": ["Luma Lighting Co.", "INVOICE NO: LX-20   Date :   4 May 2026", "", "Goods         Amount Due", "40 lamps        1,240.00"]}

Output
{"date": {"end": 39, "line": 1, "start": 29, "value": "4 May 2026"}, "invoice_no": {"end": 17, "line": 1, "start": 12, "value": "LX-20"}, "total": {"end": 24, "line": 4, "start": 16, "value": "1,240.00"}}
```

Teeno values teen rules se milti hain: usi cell mein, agle cell mein, aur ek line neeche columns se.

## Samasya samjho

- Value usi cell se, agle cell se, ya neeche wale cell se aati hai. Colon tay karta hai kahan se.
- Saare fields ke label cells maayne rakhte hain, sirf us field ke nahi jise dhoondh rahe ho.
- `start` aur `end` poori line mein gine jaate hain, cell mein nahi.

> **Note:** Model se aksar fields ke saath quote bhi maangte hain. Yahi check phir quote ko text mein dhoondhta hai, aur jo quote wahan nahi hai uska field insaan ke paas jaata hai.

## Hal tak pahuncho

### Example 1: teen khaanon ki ek row

Line `Buyer   Port   Currency` ke neeche ki line mein sirf `USD` hai, teesre label ke neeche. Columns ke hisaab se wo currency ka hai. Buyer aur port khaali hain.

**Kyun ye example?** Isme dikhta hai ki cells ko sirf ginna kaafi nahi: neeche ka pehla cell pehle label ki value nahi hai.

### Brute force

Har field ke liye page ke har cell ko label maan kar teeno rules dobara lagao. Jawab sahi hai, par har line kai baar cells mein kaati jaati hai.

### Optimal

Saari lines ko ek baar columns ke saath cells mein kaato. Ek helper bataye ki cell kis field ka label hai aur colon ke baad ka text kahan se shuru hota hai. Cells par upar se neeche chalo, mil chuke fields chhodo, aur jo padosi khud label ho use mat lo.

## Code likho

Input padho, `find_fields` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c · f) per case, c cells and f labels hai aur extra space O(c) hai.

Aam galti: Ye maan lena ki line mein agli cheez hi value hai. Asli forms mein khaali khaane aam hain, aur tab label hi order number ban kar save ho jaata hai.

**Bina jagah ki value sirf ek daava hai; jagah wali value ko insaan jaanch sakta hai.**
