## Samasya

**Jis sheet mein upar titles aur neeche total hai, usme se members ki rows nikaalo.**

```text
Input
1
{"text": "Rampur Milk Centre\nMorning 12 Nov 2026\nMember,Name,Litres\n104,Asha,6.5\n\n117,Bhola Yadav,4\nTotal,,10.5\n"}

Output
[{"Litres": "6.5", "Member": "104", "Name": "Asha"}, {"Litres": "4", "Member": "117", "Name": "Bhola Yadav"}]
```

Line 3 `Member` se shuru hoti hai, isliye wahi header hai. Lines 4 aur 6 rows hain, line 5 khaali hai, aur line 7 `Total` se shuru hoti hai, isliye padhna do dicts ke saath ruk jaata hai.

## Samasya samjho

- Header ki jagah har centre par badalti hai, uska pehla cell nahi.
- Spreadsheet khaali row ko sirf commas se likhta hai.
- Total ke neeche sirf baatein hain: signature, phone number, late aaya can.

> **Note:** Sheet mein total ho to use apne sum se milao. Saari rows padhi gayin ya nahi, iska ye sabse sasta check hai.

## Hal tak pahuncho

### Example 1: ek centre jiski ek hi title line hai

Lines hain `Centre 4`, `Member,Name`, `9,Asha`, `,`, `Total,1`. Pehli line header nahi hai. Doosri hai. Teesri row hai, chauthi ke dono cells khaali hain isliye chhoot jaati hai, paanchvi table khatam karti hai. Ek dict lautta hai.

**Kyun ye example?** Isme har tarah ki line ek baar hai, aur header line 3 par nahi hai.

### Brute force

Saare cells ki table banao, pehle column mein `Member` aur phir `Total` dhoondho, aur beech ka hissa rakho. Padhne mein aasaan hai, par total ke neeche ka sab kuch bhi kaatta hai.

### Optimal

Lines par ek baar chalo. Jab tak header nahi mila, sirf dekho ki ye line header hai ya nahi. Uske baad `Total` par ruko, bina text wali row chhodo, chhoti row ko `""` se bharo aur header ke naamon se jodo.

## Code likho

Input padho, `read_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per sheet hai aur extra space O(n) hai.

Aam galti: Header ko line 3 par fix kar dena kyunki pehli sheet mein wahin tha. Agla centre upar apna phone number jod deta hai, aur phir columns ke naam kisi member ki row se bante hain.

**Table ko uske likhe se pehchaano, pichhli baar wo kahan thi usse nahi.**
