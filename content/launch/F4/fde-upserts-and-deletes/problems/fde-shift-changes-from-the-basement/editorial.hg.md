## Samasya

**Der se, do baar aur ulte kram mein aaye messages se aaj ka board banana.**

```text
Input
1
{"messages": [{"shift": "SH-1", "version": 1, "start": "20:00", "worker": null}, {"shift": "SH-2", "version": 1, "start": "08:00", "worker": "W3"}, {"shift": "SH-1", "version": 3, "start": "22:30", "worker": "W7"}, {"shift": "SH-1", "version": 2, "start": "20:00", "worker": "W7"}, {"shift": "SH-2", "version": 2, "cancelled": true}]}

Output
{"board": {"SH-1": {"start": "22:30", "worker": "W7"}}, "ignored": 1}
```

`SH-1` version 3 par rehti hai, kyunki version 2 uske baad aaya. `SH-2` board se hat gayi.

## Samasya samjho

- Aane ka kram ye nahi batata ki kaunsa message naya hai; `version` batata hai.
- Barabar version ka matlab dohraaya hua message, isliye wo bhi ignore hota hai.
- Cancel hui shift board par nahi hai, par uska version ab bhi yaad hai.

> **Note:** Delete hue record ka bacha hua version tombstone kehlata hai. Asli systems kuch hafte baad tombstones hata dete hain, jab koi purana message raaste mein ho hi nahi sakta.

## Hal tak pahuncho

### Example 1: cancel jo apni shift se aage nikal gaya

Version 3 pehle aata hai aur shift cancel karta hai. Hum likhte hain: sabse bada 3. Phir version 2 start aur worker ke saath aata hai. 2, 3 se upar nahi hai, isliye ignore, aur board khaali rehta hai. Version 4 shift phir kholta hai, aur ab wo dikhti hai.

**Kyun ye example?** Version 2 se pehle aur baad mein board khaali hai, isliye sirf board dekhkar pata nahi chalta ki kya karna hai.

### Brute force

Har message ke liye us shift ke pehle ke saare messages dekho. Jawab sahi hain, par 50,000 messages wale din mein kai minute lagte hain.

### Optimal

Do dict rakho: har shift ka sabse bada version, aur board. Jo message us version ke barabar ya neeche ho, wo ignored mein gina jaata hai. Warna uska version likho, phir shift ko board par lagao ya hatao.

## Code likho

Input padho, `shift_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per case hai aur extra space O(shifts) hai.

Aam galti: Version ko board ki row ke andar rakhna. Cancel row hata deta hai, version bhi saath chala jaata hai, aur der se aaya message naya ban kar ghus jaata hai.

**Shift delete karo, par uske version ki yaad kabhi nahi.**
