## Samasya

**Exact total, exact sabse badi entry, aur safe range ke bahar kitni entries hain?**

```text
Input                   Output
3                       9007199254740988 9007199254740991 0
9007199254740991 2 -5
```

Sample 1 ki entries limit khud, 2 aur -5 hain. Total limit minus 3 hai, limit sabse badi hai, aur koi entry range ke bahar nahi.

## Samasya samjho

- Entries strings ki tarah aati hain, to tumhare code se pehle kuch round nahi hota.
- Limit khud safe ginti jaati hai.

> **Note:** `BigInt` ko `+` mein number ke saath mix nahi kar sakte.

## Hal tak pahuncho

### Example 1: ek jaise dikhte do padosi

Entries 9007199254740995 aur -1 lo. Pehli limit ke upar hai, to unsafe count 1. Total 9007199254740994 aur sabse badi 9007199254740995. Aam numbers se pehli entry pehle hi kisi aur value mein save ho jaati.

**Kyun ye example?** rounding conversion ke waqt hi ho jaati hai, kisi bhi sum se pehle.

### Brute force

Digit strings par kaagaz jaisa jod karo aur signs haath se sambhalo. Exact hai par lamba.

### Optimal

Har entry par `BigInt(text)` chalao. Total `0n` se, best pehli entry se, aur ek counter rakho. Har value ko `BigInt(Number.MAX_SAFE_INTEGER)` aur uske negative se compare karo. `Math.max` `BigInt` nahi leta, isliye `>` se compare karo.

## Code likho

Input padho, `auditLedger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) hai aur extra space O(d) hai.

Aam galti: `BigInt(Number(text))` likhna, jo pehle round karta hai aur phir galat value ko exact rakhta hai.

**Bade poore numbers text se seedha BigInt mein jaate hain.**
