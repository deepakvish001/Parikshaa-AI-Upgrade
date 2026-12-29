## Samasya

**Agent ko cycles ke moves propose karne do, aur sirf wahi likho jo allowed, approved aur ab bhi sach ho.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24\n8;Old Market;CP-115;30/06/2027;12", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}, {"id": "M2", "place": "Old Market", "permit": "CP-115", "allowed": 20}], "day": "2026-12-01", "moves": [{"do": "move", "from": "S-007", "to": "S-008", "cycles": 9}, {"do": "move", "from": "S-007", "to": "S-008", "cycles": 6}, {"do": "say", "text": "Moved 6 to stand 8."}], "verdicts": [{"yes": true}]}

Output
{"cycles": {"S-007": 18, "S-008": 18}, "log": [{"ask": [["S-007", 24, 18], ["S-008", 12, 18]], "yes": true}, {"cycles": 18, "write": "S-007"}, {"cycles": 18, "write": "S-008"}], "results": [{"error": "limit"}, {"ok": [["S-007", 24, 18], ["S-008", 12, 18]]}], "status": "done", "text": "Moved 6 to stand 8."}
```

Sample 1 mein stand 8 par 20 allowed hain aur 12 hain, isliye 9 aur limit ke bahar hain aur Farid se poochha nahi jaata. 6 ka move 24 se 18 aur 12 se 18 dikhaya jaata hai, wo haan kehta hai, kuch badla nahi, aur dono cards likhe jaate hain.

## Samasya samjho

- Jo galtiyan code khud dekh sakta hai wo Farid ka time nahi leti.
- Na yaad rakhi jaati hai; stale proposal na nahi hai.
- Ek haan dono cards ke liye hai, isliye ya to dono badalte hain ya koi nahi.

> **Note:** Asli board par doosra write bhi fail ho sakta hai. Tab pehla wapas lena padta hai, ya dono badlaav ek hi call mein jaane chahiye.

## Hal tak pahuncho

### Example 1: do moves wali subah

S-02 par 9 hain aur S-05 par 10 allowed mein se 4. Agent 5 propose karta hai: 9 se 4 aur 4 se 9. Farid soch raha hai tabhi koi S-05 par 3 cycles laata hai, ab wahan 7 hain. Wo haan kehta hai, par 9 likhne se wo 3 kho jaati aur asli 12 limit ke bahar hai. Result stale hai, kuch nahi likha jaata.

**Kyun ye example?** Haan imaandaar thi aur numbers tab sahi the jab usne dekhe; bas time nikal gaya.

### Brute force

Conditions ki lambi kadi aur refused moves ki list ke saath ek loop. Kaam wahi karta hai, par har naya rule kadi ko padhna mushkil banata hai.

### Optimal

Loop chhota rakho: move maango, `say` par khatam karo, warna ek result jodo. Cycles ka move ek function hai jismein statement ke kram se jaldi wale returns hain. Wo padhe hue dono cards rakhta hai, unse lines banata hai, poochhta hai, dobara padhta hai aur poore cards milata hai. Phir baad wale numbers apne paas ke versions ke saath likhta hai.

## Code likho

Input padho, `run_agent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Dobara sirf cycles ka number dekhna, ya sirf dene wala stand. Jo stand un paanch minute mein band ho gaya uski cycles utni hi hain, phir bhi use aur nahi milni chahiye.

**Haan usi ki hoti hai jo dikhaya gaya tha; zameen khisak jaaye to phir poochho.**
