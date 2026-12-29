## Samasya

**Chhe steps ke results se tay karo ki Monday ho sakta hai ya nahi, kin stands ke liye, aur baaki ko kya chahiye.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n1;Lake Gate;CP-114;31/12/2027;24\n2;Old Market;CP-120;31/12/2026;12\n3;Law College;CP-131;31/12/2027;25\n4;Fort Road;CP-140;31/12/2027;9\n5;Rose Park;CP-150;30/11/2026;8", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}, {"id": "M2", "place": "Old Market", "permit": "CP-120", "allowed": 20}, {"id": "M3", "place": "Law College", "permit": "CP-131", "allowed": 25}, {"id": "M4", "place": "Fort Road", "permit": "CP-140", "allowed": 18}, {"id": "M5", "place": "Rose Park", "permit": "CP-150", "allowed": 22}], "sent": {}, "cards": {}, "trouble": {}, "rules": [{"id": "R1", "text": "Lights must burn from 6 to 10 in the evening. The fine is 250 rupees."}], "golden": [{"id": "G1", "kind": "rule", "question": "What is the fine for no lights?", "want": [["250"]], "source": ["R1"], "replies": [{"text": "The fine is 250 rupees.", "sources": ["R1"]}]}], "moves": [], "verdicts": [], "log": [{"ask": [["S-001", 26, 24], ["S-004", 7, 9]], "yes": true}, {"write": "S-001", "cycles": 24}, {"write": "S-004", "cycles": 9}], "day": "2026-12-07"}

Output
{"decision": "go with some", "ready": ["M1", "M2", "M3", "M4"], "soon": ["M2"], "stop": [], "wait": {"M5": ["permit"]}}
```

Sample 1 mein paanch mein se chaar records ready hain, theek 80 percent, aur shuruaat ko kuch nahi rokta: go with some. `M5` ka permit 30 November ko khatam ho gaya, isliye wo wait karta hai. `M2` ka 31 December ko khatam hota hai, shuruaat ke 24 din baad, isliye wo `soon` list mein hai.

## Samasya samjho

- Hissa master list mein se hai. Jo stand sheet mein kabhi aaya hi nahi wo bhi saath mein se ek hai.
- Rokne wali baatein aur wait karne wale stands alag hain: khatam hua permit ek stand ko rokta hai, bina haan ka write sabko.
- Saari wajahein ek saath: Meenal ek stand ko ek baar phone kare, teen baar nahi.

> **Note:** Abhi likh lo ki 80 aur 90 kaun badal sakta hai, aur Sunday shaam ko unhe mat chhuo.

## Hal tak pahuncho

### Example 1: ek chhota log

Farid S-02 ko 9 se 6 aur S-05 ko 7 se 10 karne par haan kehta hai. Phir teen writes aate hain: S-02 par 6, S-05 par 10, S-02 par 6. Pehle do dono lines kha jaate hain. Teesre ke liye line nahi bachi, bhale hi wo pehle jaisa hi dikhta hai, isliye shuruaat `"approval"` par rukti hai.

**Kyun ye example?** Sirf "kya iski kabhi ijaazat thi" poochhne se ek haan kitne bhi writes ka kaam chala deti.

### Brute force

Har write ke liye log mein peeche dekho ki koi line bina use hui bachi hai ya nahi, aur har record ke liye pairs mein dhoondho. 60 records mein time ka pata nahi chalta, aur check karne ke liye ye achchha hai.

### Optimal

Log ko ek baar padho, stand aur baad ke number ki ginti ke saath. Phir `pairs` ko ulta karo aur master list par chalo: stand nahi, card nahi, ya card ke baare mein baaton ki list. Jiski koi wajah nahi wo ready hai. Aakhri lines poore numbers milati hain: ready ka 5 guna aur sab ka 4 guna.

## Code likho

Input padho, `go_live` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m + e) hai aur extra space O(m + e) hai.

Aam galti: Hissa sirf match hue stands mein se nikalna. 46 mein se 45 shaandaar Monday lagta hai, jabki 14 stands page par hain hi nahi.

**Sabki list ke saamne gino, har wajah batao, aur bina haan ka ek write bhi sab rok de.**
