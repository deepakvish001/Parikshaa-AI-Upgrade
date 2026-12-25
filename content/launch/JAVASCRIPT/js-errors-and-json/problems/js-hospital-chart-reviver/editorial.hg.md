## Samasya

**JSON text parse hote waqt values kaise badlein?**

```text
Input                                                               Output
2                                                                   {name:"ravi",seenAt:570,pulses:[72,0]}
{"name":"ravi","seenAt":"09:30","temp":"NA","pulses":[72,"NA",0]}   {at:Bed("B",4),note:"10:15"}
{"at":{"ward":"B","bed":4},"note":"10:15"}
```

Sample 1 mein `seenAt` 570 ban jaata hai, `temp` property gayab hoti hai, aur pulses array `[72,0]` banta hai, zero bacha rehta hai.

## Samasya samjho

- Reviver `JSON.parse` ka doosra argument hai.
- Andar ki values apne holder object se pehle revive hoti hain.
- `null` ek asli JSON value hai, missing jaisi nahi.

> **Note:** aakhri call mein key khaali hoti hai aur wo poore text ki value deti hai.

## Hal tak pahuncho

### Example 1: list mein gayab pulse

`{"p":["NA",5]}` mein reviver pehle index 0 par `NA` dekhta hai aur `undefined` deta hai, to hole banta hai. Phir 5 waisa rehta hai. Uske baad array aata hai aur filter hokar `[5]` banta hai. Aakhir mein poora object. `filter` holes khud chhod deta hai.

**Kyun ye example?** isse dikhta hai ki array ko uski baari par sambhalna kyun zaroori hai.

### Brute force

Normal parse karo aur phir apni recursion se result chalo aur naye objects banao. Chalta hai, par wahi walk dobara hoti hai jo `JSON.parse` pehle hi karta hai.

### Optimal

`NA` ke liye `undefined` return karo. Array ke liye filtered copy. `At` par khatam key ke liye check karo ki value do digits, colon, do digits wali string hai, phir minutes nikalo. Apni `ward` aur `bed` keys wale object ke liye `Bed` return karo. Bachche pehle aate hain, isliye hataya gaya `ward` object check hone tak ja chuka hota hai.

## Code likho

Input padho, `readChart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size) hai aur extra space O(size) hai.

Aam galti: missing data dhoondhne ke liye `if (!value)` likhna, jo `0`, `false` aur empty string bhi hata deta hai.

**Reviver patton se upar ki taraf chalta hai, isliye parents saaf bachche dekhte hain.**
