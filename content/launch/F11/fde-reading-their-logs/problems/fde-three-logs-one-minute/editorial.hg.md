## Samasya

**Time likhne ke teen dhang wale teen logs ko ek list mein jodo, aur uska ek hissa kaato.**

```text
Input
1
{"logs": {"gateway": ["{\"ts\": 1791603901250, \"msg\": \"order 8841 accepted\"}", "{\"ts\": 1791603905000, \"msg\": \"order 8841 lost\"}"], "risk": ["10-10-2026 09:15:01,300 WARN margin low for 8841", "10-10-2026 09:15:03,007 ERROR no limit file", " at Margin.check(line 41)", " at Rules.load(line 9)"], "link": ["2026-10-10T03:45:02Z sent 8841"]}, "start": "2026-10-10 09:15:00", "end": "2026-10-10 09:16:00"}

Output
[{"at": "2026-10-10 09:15:01.250", "from": "gateway", "more": 0, "text": "order 8841 accepted"}, {"at": "2026-10-10 09:15:01.300", "from": "risk", "more": 0, "text": "WARN margin low for 8841"}, {"at": "2026-10-10 09:15:02.000", "from": "link", "more": 0, "text": "sent 8841"}, {"at": "2026-10-10 09:15:03.007", "from": "risk", "more": 2, "text": "ERROR no limit file"}, {"at": "2026-10-10 09:15:05.000", "from": "gateway", "more": 0, "text": "order 8841 lost"}]
```

Ek hi time line par risk engine ka 09:15:03.007 wala error gateway ke 09:15:05 wale khoye order se pehle hai.

## Samasya samjho

- 1970 se UTC milliseconds saajha roop hai; sirf `at` phir se Indian time mein likha jaata hai.
- Bina time wali line upar ki entry ka hissa hai, chahe kisi bhi cheez se shuru ho.
- Poora second `.000` maana jaata hai, isliye link ki line thodi jaldi khadi ho sakti hai.

> **Note:** Aakhri baat teams ko batao. Link aur baakiyon ke beech ek second se kam ke antar par tika kram kuch sabit nahi karta.

## Hal tak pahuncho

### Example 1: aadhi raat ke aas paas do entries

Link kehta hai `2026-03-31T19:00:00Z`. Plus 5:30, ye 1 April, 00:30:00 hai. Risk kehta hai `01-04-2026 00:29:59,900`. Isliye risk pehle hai, bhale hi uski file mein tareekh baad ki hai.

**Kyun ye example?** Zone ke saath tareekh bhi badalti hai, sirf ghante nahi.

### Brute force

Har time haath se Indian text mein likho, mahine ki lambai aur leap year ke saath, aur baar-baar sabse chhota nikaalo. Check ke liye achha, hazaaron lines ke liye dheema.

### Optimal

Har entry ko uske milliseconds mein badlo. Risk file mein pichhli entry yaad rakho aur bina time wali har line uske liye gino; upar entry na ho to line chhodo. Entries gateway, risk, link ke kram mein jodo aur sirf time se sort karo: stable sort barabar time par yahi kram rakhta hai. Window sabse ant mein kaato.

## Code likho

Input padho, `one_timeline` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Padhte-padhte window kaatna. Tab bahar wali entry ka trace andar wali aakhri entry se chipak jaata hai.

**Pehle poori entries, phir ek ghadi, phir window.**
