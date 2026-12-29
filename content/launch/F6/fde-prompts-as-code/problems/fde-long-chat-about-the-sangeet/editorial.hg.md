## Samasya

**Chat ke aakhri hisse se jitna fit ho bhejo, aur baaki ke facts saath le jao.**

```text
Input
2
{"system": "Be short.", "turns": [{"role": "user", "content": "Hello, a sangeet on 12 May for 300 guests. Is the garden free, and how late may the band play?", "facts": {"date": "12 May", "guests": "300"}}, {"role": "assistant", "content": "The garden is free. The band may play till ten.", "facts": {}}, {"role": "user", "content": "And the stage?", "facts": {}}], "limit": 40}
{"system": "Be short.", "turns": [{"role": "user", "content": "Any lift?", "facts": {}}], "limit": 12}

Output
[{"content": "Be short.\nLeft out: 2 messages. Known so far: date = 12 May; guests = 300.", "role": "system"}, {"content": "And the stage?", "role": "user"}]
[{"content": "Be short.", "role": "system"}, {"content": "Any lift?", "role": "user"}]
```

Case 1 mein lamba pehla message jaata hai, par uski date aur guests ki ginti note mein rehti hai.

## Samasya samjho

- Turns jodi mein jaate hain, taaki bacha hua hissa user se shuru ho.
- Guest ki sabse nayi baat jeet-ti hai: line ke andar bhi, aur line ke khilaaf bhi.
- Line bhi us cheez ka hissa hai jiske tokens lagte hain.

> **Note:** Asli kaam mein facts har message ke baad ek chhote extraction kadam se aate hain, ya booking form se.

## Hal tak pahuncho

### Example 1: ek chat jo ek token zyada hai

Teen chhote messages note ke saath 20 ke hain, aur limit 19 hai. Do chhodne se 9 tokens bachte hain, par unki aur date ki line 12 leti hai. To kuch fit nahi hota, aur insaan sambhalta hai. Jo program line bhool jaaye wo 11 ginta hai aur asal mein 23 bhejta hai.

**Kyun ye example?** Ye dikhata hai ki line ko baaki ke saath hi naapna hai.

### Brute force

Har mumkin shuruaat ka jawab banao, limit ke andar wale rakho, aur sabse lamba lo. Sahi aur seedha hai; bas zaroorat se zyada lists banati hai.

### Optimal

Shuruaat sabse purane se try karo: 0, 2, 4 … turns chhode hue. Har ek ke liye jaane wale turns ke facts jama karo, jo kisi bache turn mein hain unhe hatao, messages banao aur `cost` se poocho. Pehli list jo fit ho wo sabse zyada turns rakhti hai, use lautao.

## Code likho

Input padho, `fit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) per case hai aur extra space O(n) hai.

Aam galti: Sabse naye message se peeche chalna aur pehli lambi list par ruk jaana. Ek message aur lene par facts ki line chhoti ho sakti hai, aur tab phir zyada fit hota hai.

**Chat se jo kaato, uske facts peeche chhod kar jaane chahiye.**
