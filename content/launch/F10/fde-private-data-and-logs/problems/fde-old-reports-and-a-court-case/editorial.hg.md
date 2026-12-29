## Samasya

**Aaj raat ke records ko teen mein baanto: delete, held, aur jo saaf nahi.**

```text
Input
1
{"today": "2026-11-30", "keep": {"report": 90, "note": 10}, "records": [{"id": "R1", "kind": "report", "patient": "LP-7", "made": "2026-08-31", "amended": null}, {"id": "R2", "kind": "report", "patient": "LP-7", "made": "2026-09-01", "amended": null}, {"id": "R3", "kind": "report", "patient": "LP-9", "made": "2026-05-02", "amended": null}, {"id": "N1", "kind": "note", "patient": "LP-9", "made": "2026-05-02", "amended": "2026-11-25"}, {"id": "C1", "kind": "consent", "patient": "LP-7", "made": "2020-01-01", "amended": null}], "holds": [{"case": "court-41", "patient": "LP-9", "from": "2026-05-01", "to": "2026-05-31", "placed": "2026-10-01", "lifted": null}]}

Output
{"ask": ["C1"], "delete": ["R1"], "held": {"R3": ["court-41"]}}
```

R1 apne 90 din se ek din aage hai aur R2 nahi. R3 chala jaata, par court case use bachata hai. `consent` ka samay tay nahi hai, isliye C1 insaan ke liye sawaal hai.

## Samasya samjho

- Din `made` aur `amended` mein se baad wale se gine jaate hain.
- Hold ka period sirf `made` ko dekhta hai.
- Photo ka apna alag faisla nahi hota.

> **Note:** Asli job har raat `held` ko apne log mein likhta hai. Jab vakeel poochhe ki purani report abhi tak kyun hai, to jawab taiyaar hota hai.

## Hal tak pahuncho

### Example 1: ek patient par do holds

Ek report 10 March ko bani aur 1 July ko sudhaari gayi, rakhne ke din 5. December mein wo purani hai. Ek hold March ka hai: 10 March uske andar hai, isliye report held hai, jabki July ka sudhaar andar nahi hai.

**Kyun ye example?** Ek hi record do alag din istemaal karta hai, ek apni umar ke liye aur ek hold ke liye.

### Brute force

Har hold par jao aur jo wo bachata hai us par nishaan lagao, phir har photo ki report poori list mein dhoondho. Jawab sahi hai, par hazaaron records mein ye dhoondhna unke square ki tarah badhta hai.

### Optimal

Aaj laagu holds aur ID se records ki dictionary rakho. Har record ke liye faisla karne wala record lo. Pata nahi to ask, chhota hai to kuch nahi, phir milte hue holds tay karte hain ki held ya delete. In sawaalon ka kram hi solution hai.

## Code likho

Input padho, `night_clean` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · h) per case hai aur extra space O(r) hai.

Aam galti: Photo ko baaki records jaisa maan lena. Uska apna samay pehle khatam ho jaata hai, aur court ko bina slides ki report milti hai.

**Delete tabhi karo jab har sawaal ka jawab saaf ho.**
