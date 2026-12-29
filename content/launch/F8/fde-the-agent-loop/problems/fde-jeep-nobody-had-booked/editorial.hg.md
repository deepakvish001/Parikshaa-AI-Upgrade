## Samasya

**Parivaar ko trip ke har part ke liye batao ki sach mein kya booked hai, kya held, kya fail hua aur kya shuru nahi hua.**

```text
Input
1
{"parts": ["Bus to Kaza", "Jeep to Chandratal", "Camp"], "trace": [{"from": "tool", "part": "Bus to Kaza", "did": "book", "ok": true, "ref": "B-31"}, {"from": "tool", "part": "Jeep to Chandratal", "did": "search", "ok": true}, {"from": "model", "text": "Now I will book the jeep to Chandratal."}]}

Output
["I could not finish this plan. 1 of 3 parts are booked.", "Bus to Kaza: booked, reference B-31.", "Jeep to Chandratal: only looked at, not booked.", "Camp: not started."]
```

Bus ki achhi booking hai. Jeep ki sirf search hai, isliye wo `only looked at` hai, aur camp ko kisi ne chhua hi nahi.

## Samasya samjho

- Model ke sentences plan hain, facts nahi.
- Parivaar ke liye `held` aur `booked` do alag baatein hain: hold `until` par khatam hota hai.
- Fail hui koshish wo nahi chheenti jo unke paas pehle se hai.

> **Note:** Yahi lines operator ke desk par baithe insaan ko bhi do. Wo poori chat padhe bina wahin se aage badh sakta hai.

## Hal tak pahuncho

### Example 1: camp jo pehle sold out tha aur phir mil gaya

Camp ka pehla hold `sold out` se fail hota hai, doosra 20:00 tak achha hai, aur phir card refuse hone se booking fail hoti hai. Line kehti hai held until 20:00.

**Kyun ye example?** Isme ek failure hold se pehle hai aur ek baad mein, aur dono alag tarah gine jaate hain.

### Brute force

Har part ke results alag nikaalo aur ant se aakhri achha badlaav dhoondho. Ye sahi hai, par har part ke liye poori trace phir padhni padti hai.

### Optimal

Ek dict mein har part ki state aur line rakho aur trace ek hi baar padho. Model ke messages chhod do. Achha result hamesha state badalta hai. Fail hua result tabhi, jab kuch held ya booked na ho. Ant mein pehli line ke liye booked parts gino.

## Code likho

Input padho, `last_word` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + n) per case hai aur extra space O(p) hai.

Aam galti: Ye aakhri message bina check ke model se likhwana. Uske steps abhi khatam hue hain, use kaam poora dikhana pasand hai, aur "I will book" jaldi hi "booked" ban jaata hai.

**Jab agent beech mein ruke, to ant tools ke results likhte hain.**
