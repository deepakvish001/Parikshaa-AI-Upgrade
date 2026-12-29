## Samasya

**Prompt ke parts ka wo order dhoondo jo calls ke asli log par sabse sasta padta.**

```text
Input
1
{"parts": ["date", "rules", "chapter"], "ttl": 300, "least": 0, "price": 10, "cached_price": 1, "calls": [{"at": 0, "parts": {"date": ["9:00", 10], "rules": ["v1", 500], "chapter": ["light", 3000]}, "question": 40}, {"at": 60, "parts": {"date": ["9:01", 10], "rules": ["v1", 500], "chapter": ["light", 3000]}, "question": 60}]}

Output
{"bill": 39700, "now": 71200, "order": ["rules", "chapter", "date"]}
```

Aaj date sabse aage hai aur har minute nayi hai, isliye uske peeche ke 3500 dohraaye tokens ka har baar poora paisa lagta hai.

## Samasya samjho

- Ek badla hua part apne baad ki har cheez ka cache bigaad deta hai, wo kitni bhi badi ho.
- `ttl` us latest call se ginta hai jisne wahi shuruaat bheji, pehli call se nahi.
- `least` se chhoti shuruaat ki koi keemat nahi, isliye ek chhota tika hua part akela shayad kaam na aaye.

> **Note:** Order badalne se pehle dekho ki jawab utne hi achhe rehte hain. Aksar date ko aakhir mein, sawaal ke paas le jaana hi kaafi hota hai.

## Hal tak pahuncho

### Example 1: tone ka note aur chapter

Tone 5 tokens ka hai aur uske do versions baari baari aate hain. Chapter 4000 tokens ka hai aur har do sawaal ke baad badalta hai. Tone aage ho to har naya chapter dono tones ke liye poora jaata hai. Chapter aage ho to har doosri call ko uske 4000 tokens mil jaate hain.

**Kyun ye example?** Yahan kam versions wala part aage rakhne wala part nahi hai; bache hue tokens faisla karte hain.

### Brute force

Har order ke liye har call ko pehle ki saari calls se milao aur aage se milte parts gino. Jawab sahi hai, aur 40 calls aur 120 orders par lagbhag 94000 comparisons hote hain.

### Optimal

Ek order ka bill dene wala ek function likho. Wo versions ki har line se uske aakhri time tak ka dict rakhta hai, isliye har call har shuruaat ke liye ek baar poochti hai. Phir aaj wale se shuru karke saare orders try karo, aur tabhi badlo jab bill sach mein kam ho.

## Code likho

Input padho, `best_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k! · n · k) per case hai aur extra space O(n · k) hai.

Aam galti: Parts ko is hisaab se sort karna ki wo kitna kam badalte hain. Pehla andaza achha hai, par wo size, saath badalne wale parts aur time limit nahi dekhta.

**Jo sabse zyada badalta hai wo aakhir mein jaata hai, aur ye sach hai ya nahi, log batata hai.**
