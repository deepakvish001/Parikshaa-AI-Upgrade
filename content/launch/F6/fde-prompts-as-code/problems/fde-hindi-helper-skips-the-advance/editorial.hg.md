## Samasya

**Hindi prompt jaane se pehle translator ko jo jo theek karna hai, uski list banao.**

```text
Input
2
{"english": [{"id": "greeting", "version": 1, "text": "Greet the guest."}, {"id": "advance", "version": 4, "text": "Ask for {advance} rupees, then write [BOOK]."}, {"id": "parking", "version": 3, "text": "Only 40 cars."}, {"id": "menu", "version": 2, "text": "Offer the menu."}], "hindi": [{"id": "greeting", "of": 1, "text": "Guest ko namaste kaho."}, {"id": "advance", "of": 4, "text": "Kaho ki hall book ho gaya, phir [BOOK] likho."}, {"id": "parking", "of": 2, "text": "Parking free hai."}]}
{"english": [{"id": "date", "version": 2, "text": "The {hall} is free on {date}."}], "hindi": [{"id": "date", "of": 2, "text": "{hall} khaali hai, {date} ko."}]}

Output
["advance: places", "parking: old", "menu: missing"]
[]
```

Advance ki jagah kho gayi hai, parking purani hai, menu missing hai, greeting theek hai.

## Samasya samjho

- `old` numbers milata hai, texts nahi: program ye nahi dekh sakta ki matlab ab bhi wahi hai ya nahi.
- Jo jagah sirf Hindi mein hai wo bhi galti hai; use koi program nahi bharta.
- Missing part ke liye sirf ek line aati hai.

> **Note:** Ye check matlab ke baare mein kuch saabit nahi karta. Dono bhashayein jaanne wala insaan part phir bhi padhta hai.

## Hal tak pahuncho

### Example 1: ek part jisme do galtiyan hain

English part ka version 5 hai, aur usme `{date}` aur `[BOOK]` hain. Hindi wala version 4 se hai, usme `{date}` do baar hai par sign nahi. Lines hain `old` aur `signs`. Do baar aayi date theek hai, kyunki set use ek hi baar rakhta hai.

**Kyun ye example?** Ye dikhata hai ki kaunsa farq bhasha ka hai aur kaunsa galti.

### Brute force

Har part ka jodidaar poori Hindi list mein dhoondho, aur texts ko brackets par haath se kaato. Sahi hai, par jagah padhne mein galti aasaani se hoti hai.

### Optimal

Hindi parts ko dict mein rakho. Har English part ke liye: jodidaar na ho ya text na ho to missing. Warna version, jagahon ka set aur signs ka set alag alag milao. Ant mein wo ids jama karo jo English mein nahi hain.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Part ki pehli galti par ruk jaana. Translator use theek karta hai, aur agli release agli galti dikhati hai.

**Translation ek copy hai jis par tareekh likhi hai: pehla text aage badhe to use batana chahiye.**
