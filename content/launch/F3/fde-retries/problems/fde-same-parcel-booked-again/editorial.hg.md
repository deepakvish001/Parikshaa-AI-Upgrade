## Samasya

**Har pickup ko ek key do, jo uske saare repeats mein ek ho aur kisi aur pickup ki na ho.**

```text
Input
1
[{"shop": "S1", "order": "A-17", "parcel": 1, "round": 1, "sent_at": "20:01:07"}, {"shop": "S1", "order": "A-17", "parcel": 1, "round": 1, "sent_at": "20:01:39"}, {"shop": "S1", "order": "A-17", "parcel": 2, "round": 1, "sent_at": "20:02:10"}, {"shop": "S2", "order": "A-17", "parcel": 1, "round": 1, "sent_at": "20:05:00"}]

Output
[1, 1, 2, 3]
```

Parcel 1 ki do requests sirf `sent_at` mein alag hain, isliye unhe ek hi key aur booking 1 milti hai. Parcel 2 aur shop `S2` ki apni keys hain.

## Samasya samjho

- Key batati hai ki dukaan kya chahti hai, na ki kaunsa message use maang raha hai.
- `round` se clerk kehta hai "haan, ek baar aur, jaan boojh kar".
- Lamba order bas 64 characters par kaatna nahi hai, warna do orders ek ho jaate hain.

> **Note:** Text ke liye Python ka apna `hash` mat lo: program har baar shuru hone par uska result badal jaata hai, aur restart ke baad repeat nayi key le kar jaata.

## Hal tak pahuncho

### Example 1: do customers jo ek jaise dikhte hain

Shop `K` ka order `3-1` aur shop `K-3` ka order `1`, dash se jode to dono `K-3-1-1-1` dete hain. List mein `["K", "3-1", 1, 1]` aur `["K-3", "1", 1, 1]` alag rehte hain.

**Kyun ye example?** Aisa joda kam hi aata hai, aur tab do mein se ek parcel bina kisi error message ke pada reh jaata hai.

### Brute force

Har nayi request ko aaj ki saari bookings se field dar field milao. Sahi hai, par caller ke paas poori list honi chahiye, aur din ki 300 requests par 45000 tak comparisons hote hain. Courier ko to bas ek chhota text chahiye.

### Optimal

`order` se spaces hatao aur bade letters karo. Gayab `parcel` aur `round` ki jagah 1 rakho. Chaaron hisse JSON list mein likho, jo hadein dikhati hai, aur uska SHA-256 hexadecimal text mein return karo: hamesha 64 allowed characters.

## Code likho

Input padho, `booking_key` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length of the request) hai aur extra space O(length of the request) hai.

Aam galti: Message bhejte waqt key banana. Key pehle try se pehle honi chahiye aur har try mein wahi rehni chahiye.

**Wahi chahat, wahi key; nayi chahat, nayi key.**
