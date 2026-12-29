## Samasya

**Chalte hue bill mein doosra price rule, shaam ka price aur din ki limit jodo, bina wo badle jo pehle tay hua tha.**

```text
Input
1
{"sessions": [{"id": "S-1", "band": "Dhulo", "day": "2026-03-20", "from": "18:00", "to": "19:40", "rate": 40000, "booked": "2026-03-02"}, {"id": "S-2", "band": "Megh", "day": "2026-04-10", "from": "10:00", "to": "11:00", "rate": 40000, "booked": "2026-04-01"}, {"id": "S-3", "band": "Megh", "day": "2026-04-10", "from": "19:00", "to": "21:00", "rate": 60000, "booked": "2026-04-02"}], "change": {"from": "2026-04-01", "evening": ["18:00", "22:00"], "most": 150000}}

Output
{"S-1": 70000, "S-2": 40000, "S-3": 110000}
```

Sample 2 mein ek band ke teen sessions May ke ek hi din par hain. Ek purana hai aur 60000 deta hai. Do naye 100000 baant-te hain: 37500 aur 62500.

## Samasya samjho

- Rule tay hone ki date ka hai, bajaane ke din ka nahi.
- Quarter poora din ka hai ya poora shaam ka, apni shuruaat se.
- Din ki limit sessions ko jodti hai, isliye use ek order chahiye.

> **Note:** Tumhare apne pehle chaar tests purane wale hone chahiye. Agar pehla rule ab doosre numbers deta hai, to follow-up ne kuch tod diya.

## Hal tak pahuncho

### Example 1: 17:50 se 18:20 ka session, 600 rupaye per ghanta

Quarters 17:50 aur 18:05 par shuru hote hain. Pehla 150 rupaye ka, doosra 225 ka, kul 375. Sirf shuruaat se dekho to 300 hota, sirf ant se dekho to 450.

**Kyun ye example?** Ek hi session dikhata hai ki "shaam ko shuru hota hai ya khatam?" poochhna kyun zaroori tha.

### Brute force

Har session mein minute dar minute chalo aur jab bhi quarter shuru ho paisa jodo. Limit ke liye har session par us din band ke saare pehle wale jodo. Aasaan hai, par sessions ek doosre se baar baar compare hote hain.

### Optimal

Sessions ko `from` aur `id` se sort karo. Rule aakhri baar tay hone ki date se chuno. Har quarter ko hourly rate ke 2 aathve hisse gino, ya 3 agar wo naye rule ka shaam wala quarter hai, aur ek baar round karo. Naye prices phir is band aur din ke bache hue mein se nikalte hain.

## Code likho

Input padho, `bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s log s) for s sessions hai aur extra space O(s) hai.

Aam galti: Purane rule ko badal dena. Jin bands ne March mein May ke liye book kiya tha, sabse pehle wahi phone karenge.

**Naya rule purane ke saath khada hota hai, aur dono taraf ko pata ek date unme se chunti hai.**
