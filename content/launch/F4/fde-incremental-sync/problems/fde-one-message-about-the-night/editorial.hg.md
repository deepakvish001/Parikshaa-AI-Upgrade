## Samasya

**Padhe gaye har lot ko theek ek ginti mein rakho, aur ek shabd mein batao ki kisi ko dekhna hai ya nahi.**

```text
Input
2
{"read": ["L-101", "L-102", "L-103", "L-104"], "answers": [{"lot": "L-101", "did": "added"}, {"lot": "L-102", "did": "refused", "why": "rate is missing"}, {"lot": "L-103", "did": "same"}, {"lot": "L-104", "did": "refused", "why": "rate is missing"}]}
{"read": ["L-101", "L-102"], "answers": [{"lot": "L-101", "did": "updated"}, {"lot": "L-102", "did": "same"}]}

Output
{"added": 1, "read": 4, "reasons": [["rate is missing", 2, ["L-102", "L-104"]]], "refused": 2, "same": 1, "unanswered": 0, "updated": 0, "verdict": "look"}
{"added": 0, "read": 2, "reasons": [], "refused": 0, "same": 1, "unanswered": 0, "updated": 1, "verdict": "good"}
```

Raat 1 mein gintiyan 1, 1 aur 2 ka jod padhe gaye 4 lots hai, aur 2 refused lots ki wajah ek hi hai. Raat 2 mein dekhne ko kuch nahi bacha.

## Samasya samjho

- `read` aaj raat ka sach hai; `answers` sirf wo hai jo portal ne kaha.
- Unanswered lot aur refused lot alag hain: unanswered ka kya hua, ye abhi kisi ko nahi pata.

> **Note:** Kisi wajah ke pehle teen lots Farida ke liye kaafi hain; wo ek kholkar dekh sakti hain ki gadbad kya hai.

## Hal tak pahuncho

### Example 1: pyaaz ke paanch lots

5 lots padhe. Answers kehte hain added, refused, refused, aur phir doosre lot ke liye updated. Ab 1 added, 1 updated, 1 refused hai, aur 2 ka koi jawab nahi. Jod 5 hai.

**Kyun ye example?** Isme dono jaal ek saath dikhte hain: dohraya hua jawab aur chuppi.

### Brute force

Har lot ke liye saare answers ant se dhoondo. Jawab sahi hai, par har lot ke liye answers phir se padhe jaate hain.

### Optimal

Answers ko lot ke hisaab se dict mein likho, taaki baad wala pehle wale ki jagah le. Phir `read` par ek baar chalo. Har lot ek ginti mein 1 jodta hai, aur refused lot apni wajah ki list mein bhi jaata hai. Wajahein sort karo, phir verdict upar se neeche chuno.

## Code likho

Input padho, `night_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + a) per night, and a sort of the reasons hai aur extra space O(r + a) hai.

Aam galti: Lots ki jagah answers ginna. Dohrayi hui calls wali raat ke baad message kehta hai ki jitne lots padhe, usse zyada update hue.

**Jo records padhe unhe gino, jo replies mile unhe nahi.**
