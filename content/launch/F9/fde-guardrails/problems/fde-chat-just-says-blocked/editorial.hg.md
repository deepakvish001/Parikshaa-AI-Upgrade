## Samasya

**Checks ne chat rok di ho to member ko dikhne wala ek text chuno.**

```text
Input
2
{"results": [{"check": "emergency", "verdict": "stop", "note": "score 0.97"}, {"check": "medicine", "verdict": "stop", "note": "med_07"}], "texts": {"other": {"rank": 50, "say": {"en": "I cannot help with this here."}}, "busy": {"rank": 60, "say": {"en": "Please try again in a minute."}}, "medicine": {"rank": 20, "say": {"en": "A doctor must answer this."}}, "emergency": {"rank": 1, "say": {"en": "Please call 112 now. Your chat is {ref}.", "hi": "Abhi 112 par call kijiye. Aapki chat {ref} hai."}}}, "lang": "hi", "ref": "C-81"}
{"results": [{"check": "medicine", "verdict": "pass", "note": ""}], "texts": {"other": {"rank": 50, "say": {"en": "I cannot help with this here."}}, "busy": {"rank": 60, "say": {"en": "Please try again in a minute."}}}, "lang": "en", "ref": "C-82"}

Output
{"say": "Abhi 112 par call kijiye. Aapki chat C-81 hai."}
{"say": null}
```

Case 1 mein `emergency` ka rank 1 hai aur `medicine` ka 20, isliye member apni language mein 112 ke baare mein padhti hai. Case 2 mein kuch nahi ruka, isliye koi text nahi.

## Samasya samjho

- Screen par ek hi baat, sabse zaroori wali, saari gadbad ki list nahi.
- Toota hua check pass nahi hota.
- Note hamare log mein jaata hai. Screen par wo sirf unki madad karta hai jo rule se bachna chahte hain.

> **Note:** Text likhne wala ye bhi bataye ki insaan ab kya kare: kis number par call ya kis office jaaye.

## Hal tak pahuncho

### Example 1: Friday shaam ko joda gaya ek check

Checks `money` (rank 30, stop), `tone_v3` (list mein nahi, stop) aur `details` (error) chale. `other` ka rank 50 hai. To `tone_v3` 50 se gina jaata hai, `money` 30 ke saath jeetta hai, aur error ka koi kaam nahi.

**Kyun ye example?** Isme ek saath stop, anjaan naam aur error hai, jaisa kisi bhi naye check ke pehle hafte mein hota hai.

### Brute force

Jo check pass nahi hua uski poori key banao: stop error se pehle, phir rank, phir jagah. Sort karo aur pehle ko bolne do. Sahi hai, par zaroorat se zyada kaam hai.

### Optimal

Ruke hue checks ke naam jama karo, anjaan ke liye `other`. Sabse chhota rank bolta hai. Stop na ho to error dekho aur `busy` lo. Phir text dhoondho: member ki language, agar hai aur khaali nahi, warna English. Ek pass kaafi hai.

## Code likho

Input padho, `tell_member` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) for c checks hai aur extra space O(c) hai.

Aam galti: Fallback sirf missing language ke liye likhna. Translators khaali cell chhod dete hain, aur khaali bubble tooti hui app jaisa lagta hai.

**Pehle tay karo kaun bolega, phir kya bolega, aur rule kyun hai ye kabhi mat batao.**
