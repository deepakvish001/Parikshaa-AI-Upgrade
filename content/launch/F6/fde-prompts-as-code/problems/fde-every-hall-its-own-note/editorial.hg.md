## Samasya

**Ek hall ka system note uske apne record aur usual baaton se likho.**

```text
Input
1
{"hall_id": "h7", "halls": {"h2": {"name": "Lotus Lawn", "music till": "23:30"}, "h7": {"name": "Kalyan Mahal", "seats": 600, "music till": "21:00", "rooms": null}}, "usual": {"music till": "22:00", "parking": true}, "order": ["seats", "parking", "music till", "rooms"]}

Output
["You answer for Kalyan Mahal.", "- seats: 600", "- parking: yes", "- music till: 21:00", "Not known: rooms. Say that the office will call."]
```

Kalyan Mahal ko apni seats aur music pata hain, parking usual wali chalti hai, aur rooms tay nahi hue. Isliye rooms aakhri line mein jaate hain.

## Samasya samjho

- `usual` sirf us baat ke liye hai jo hall ke record mein nahi hai.
- `None` usual baat ko rokta hai; use bulata nahi.
- Aakhri line model ko batati hai ki kis baat ka andaaza nahi lagana.

> **Note:** Program note ko lines ki list bana kar print karta hai, taaki milana aasaan ho.

## Hal tak pahuncho

### Example 1: ek hall jisme lift nahi hai

Usual lift `True` hai, hall kehta hai `False`. `own.get(fact) or usual.get(fact)` mein `False` gir jaata hai aur note yes kehta hai. Wheelchair wala guest aata hai aur seedhiyan milti hain. `if fact in own` ke saath note no kehta hai.

**Kyun ye example?** Ye dikhata hai ki khaali dikhne wali value bhi customer ka jawab hi hai.

### Brute force

Usual baaton ki copy par hall ka record rakho aur mile hue dict se saari lines padho. Sahi aur chhota hai, par ab dikhta nahi ki baat kahan se aayi.

### Optimal

`order` par ek baar chalo. Baat record mein ho to value wahan se lo, warna `usual` se. `None` anjaan baaton ki list mein jaata hai, baaki sab line bante hain. Ant mein anjaan baatein likho. Har baat par ek kadam ka kaam hai.

## Code likho

Input padho, `note_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) per case hai aur extra space O(f) hai.

Aam galti: Anjaan hall ko usual note de dena. Madad jaisa lagta hai, par us hall ke naam par waade karta hai jise tum jaante hi nahi.

**Pehle poocho kisne bola, phir dekho kya bola.**
