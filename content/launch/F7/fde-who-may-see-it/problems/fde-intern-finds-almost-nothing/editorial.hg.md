## Samasya

**Har person ko un files mein se sabse achhi `k` do jo wo khol sakta hai.**

```text
Input
2
{"person": {"name": "meera", "groups": ["@interns"]}, "words": ["bail", "order"], "k": 2, "files": [{"id": "F-14", "text": "order on costs", "readers": ["@interns"]}, {"id": "F-20", "text": "bail order of may", "readers": ["@partners", "meera"]}, {"id": "F-31", "text": "rent deed", "readers": ["@interns"]}]}
{"person": {"name": "vikram", "groups": ["@partners"]}, "words": ["will"], "k": 3, "files": [{"id": "F-31", "text": "rent deed", "readers": ["@partners"]}]}

Output
["F-20", "F-14"]
[]
```

`F-20` mein dono words hain aur readers mein Meera ka apna naam hai. `F-14` mein ek word hai. `F-31` mein ek bhi nahi, isliye wo result nahi hai, chahe Meera use khol sakti ho.

## Samasya samjho

- Haq person ke naam se bhi mil sakta hai aur kisi ek group se bhi.
- Missing list, `null` aur khaali list, teeno ka matlab hai koi nahi.
- `k` ye tay karta hai ki kitna dikhana hai, ye nahi ki kitna dekhna hai.

> **Note:** Asli search engine mein rights query ke andar filter ban kar jaate hain, taaki engine khud kabhi band file wapas na laaye.

## Hal tak pahuncho

### Example 1: land records team ka ek clerk

`k` 1 hai. `F-1` (sirf partners) mein 3 words hain, `F-2` (land team) mein 2, `F-3` (land team) mein 1. Clerk ki files `F-2` aur `F-3` hain, isliye jawab `F-2` hai. Pehle kaatte to sirf `F-1` bachti, aur phir kuch nahi.

**Kyun ye example?** Ye dikhata hai ki ek mazboot par band file saari khuli files ko bahar dhakel sakti hai.

### Brute force

Sabse bade score se 1 tak neeche chalo, aur har score par IDs ke kram mein wo files uthao jinme utne words hain aur jo kholi ja sakti hain. Ye sahi hai, par har text har score ke liye dobara padha jaata hai.

### Optimal

Person ka naam aur groups ek set mein daalo. Jis file ke readers us set se kuch nahi baantte, use chhod do. Baaki ko poore words ke sets se score do, score aur ID se sort karo, aur `k` par aakhri kadam mein kaato. Har text ek hi baar padha jaata hai.

## Code likho

Input padho, `search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f · w + f log f) per case hai aur extra space O(f) hai.

Aam galti: Bina list wali file ko sabke liye khula maan lena. Jab kisi ne nahi bataya ki file kaun padh sakta hai, to surakshit jawab hai koi nahi, aur clerk tak baat jaldi pahunch hi jaati hai.

**Rights tay karte hain ki kya search hoga, ye nahi ki aakhir mein kya bachega.**
