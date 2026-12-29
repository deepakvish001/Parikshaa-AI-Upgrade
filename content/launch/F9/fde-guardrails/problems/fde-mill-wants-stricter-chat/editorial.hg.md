## Samasya

**Base aur layers se ek customer ke rules nikalo, aur har mana ki hui ichchha batao.**

```text
Input
1
{"base": {"wages": {"level": "off", "locked": false, "words": ["salary"]}, "pan_form": {"level": "stop", "locked": true, "words": ["pan"]}}, "customers": [[{"name": "mill", "rules": {"wages": {"level": "stop", "add": ["bonus"]}, "pan_form": {"level": "off"}}}]]}

Output
[{"refused": [["mill", "pan_form", "level"]], "rules": {"pan_form": {"level": "stop", "words": ["pan"]}, "wages": {"level": "stop", "words": ["bonus", "salary"]}}}]
```

`wages` locked nahi hai, isliye level aur word badalte hain. `pan_form` `stop` par locked hai, aur `off` kamzor hota.

## Samasya samjho

- `level` ki teen haalat alag hain: likha hi nahi, level ke saath likha, `None` ke saath likha.
- Lock base ko bachata hai. Plan ne upar se jo joda, use company wapas hata sakti hai.
- Mana karna batana zaroori hai. Jo ichchha chupchaap gayab ho jaaye, wo support call ban kar lautti hai.

> **Note:** Mana ki hui cheezein customer ke naam ke saath rakho. Jisne ichchha likhi, wo chat live hone se pehle unhe padhe.

## Hal tak pahuncho

### Example 1: ek locked rule aur do layers

Base: `claims` `warn` par, locked, words "agent". Plan `stop` karta hai aur "broker" jodta hai. Company `warn` maangti hai aur dono words hatati hai. `warn` base se neeche nahi, isliye lag jaata hai. "broker" jaata hai, "agent" mana hota hai.

**Kyun ye example?** Ye dikhata hai ki ichchha ka har hissa alag se parkha jaata hai.

### Brute force

Har rule ke liye saari layers dobara chalao, mana ki hui cheezein unki jagah ke saath jama karo, phir sort karo. Sahi hai, par har layer har rule ke liye padhi jaati hai.

### Optimal

Naya dict banao, har rule ke words ki nayi list ke saath. Layers par ek baar chalo aur sirf copy badlo. Locked rule ko base se milao: uska level sabse neeche ki had hai, uske words pakke hain.

## Code likho

Input padho, `rules_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + w) for r rules and w wishes, with short word lists hai aur extra space O(r) hai.

Aam galti: `dict(base)` se copy karna. Bahar ka dict naya hai, par andar ki lists wahi hain, aur mill ke words agle customer tak pahunchte hain.

**Base padho, copy likho, aur lock ko sirf base dekhne do.**
