## Samasya

**Fixed width file ki lines ko fields mein kaato, bank ke kaagaz ki positions se.**

```text
Input
1
{"layout": [["account", 2, 9, "text"], ["name", 10, 19, "text"], ["amount", 20, 28, "paise"], ["status", 29, 30, "text"]], "text": "H20261114 SOUTH BRANCH\nD41770012ASHA DEVI 00125000 OK\nD51200344BHOLA     00098050 NO\nT0002\n"}

Output
[{"account": "41770012", "amount": 125000, "name": "ASHA DEVI", "status": "OK"}, {"account": "51200344", "amount": 98050, "name": "BHOLA", "status": "NO"}]
```

Dono payout lines ek hi jagah par kat-ti hain. Characters 2 se 9 account hai, 10 se 19 naam, 20 se 28 amount paise mein, 29 aur 30 status. Head aur tail chhoot jaate hain.

## Samasya samjho

- Character ka matlab uski jagah batati hai, shabdon ke beech ke spaces nahi.
- Account number digits se bana ek naam hai. Usse hisaab kabhi nahi karte.
- Khaali amount 0 nahi hai: bank ne kuch kaha hi nahi.

> **Note:** Tail mein aksar payouts ki ginti hoti hai. File koi use kare, usse pehle use apni list ki lambai se milao.

## Hal tak pahuncho

### Example 1: ek chhote field wala layout

Layout mein `code` 2 se 4 par hai aur `sum` 5 se 8 par. Line `D007015-` hai. Slice 1 se 4 `007` hai, ek text, isliye waisa hi rehta hai. Slice 4 se 8 `015-` hai, isliye value -15 hai.

**Kyun ye example?** Zeros dono fields mein hain, aur sirf ek mein unka matlab hai.

### Brute force

Har line ko poori width tak bharo, characters ko number do, aur har field ke characters ek ek karke uthao. Ye kaagaz ko shabd dar shabd maanta hai, aur slice ka kaam haath se karta hai.

### Optimal

Jo line `D` se shuru nahi hoti use chhodo. Har field ke liye `line[first - 1:last]` lo aur spaces kaato. `paise` mein khaali se `None`, ant ke minus se negative number, aur zeros `int` sambhaal leta hai.

## Code likho

Input padho, `read_answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per file hai aur extra space O(n) hai.

Aam galti: Line ko spaces par kaatna. `ASHA` ke liye chalta hai, aur phir `ASHA DEVI` baad ke har field ko ek jagah khiska deta hai.

**Fixed width file mein positions par bharosa karo, aur kisi cheez par nahi.**
