## Samasya

**Do registers se line dobara banao aur closing order print karo.**

```text
Input       Output
5           5 1 3 2 4
4 1 5 2 3
1 5 4 2 3
```

Opening register me station 4 pehle aata hai, isliye wahi head hai. Track register me 1 aur 5 usse pehle hain aur 2 aur 3 uske baad.

## Samasya samjho

- Opening register head, left, right hai.
- Track register left, head, right hai.
- Jawab left, right, head hona chahiye, aur saare codes alag hain.

> **Note:** Akela track register ye nahi bata sakta ki head kaun hai. Ye opening register batata hai.

## Hal tak pahuncho

### Example 1: head aur left side ki jodi

Opening 3 1 2 aur track 1 2 3 lo. Head 3 hai, aur 1 aur 2 dono uske left me hain. Us hisse me opening me 1 pehle hai, to wahi upar hai; track me 2 uske baad hai, to wo 1 ke right me hai. Closing order 2 1 3 hai.

**Kyun ye example?** Left hissa ek akela station nahi hai, isliye baantne wala wahi niyam do baar lagana padta hai.

### Brute force

Head ko track register me dhoondho, dono lists kaato, aur dohrao. Har station par dhoondhne aur copy karne me lagbhag n steps lagte hain, to lambi line me billions steps ho jaate hain.

### Optimal

Opening register padho aur khule stations stack par rakho. Naya station aam taur par top ka left child hota hai. Par jab tak top agle bache track entry ke barabar hai, uski left side khatam hai, to use pop karo; tab naya station aakhri pop hue ka right child hai. Aakhir me head, right, left chalo aur list ulti kar do.

## Code likho

Input padho, `closingOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:station-registers-give-closing-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: opening register ko ulta padh dena. Bahut se trees me isse right pehle aur left baad me aa jaata hai.

**Preorder heads deta hai, aur inorder batata hai ki kaun kis side hai.**
