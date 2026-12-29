## Samasya

**Test ko chune hue customers ke saath phir se chalao aur gino ki naya version kitni baar phir bhi jeetta hai.**

```text
Input
1
{"messages": [{"customer": "C-1", "old_ok": false, "new_ok": true}, {"customer": "C-2", "old_ok": false, "new_ok": true}, {"customer": "C-3", "old_ok": true, "new_ok": false}], "rounds": 4, "sure": 90, "seed": 2}

Output
{"gain": 1, "real": false, "won": 3}
```

Teen mein se do customers ko fayda hua, phir bhi chaar mein se ek round haara gaya. 75 percent maange gaye 90 se kam hai, isliye jeet kismat ho sakti hai.

## Samasya samjho

- Ikaai customer hai, kyunki ek insaan ke messages saath saath sahi ya galat hote hain.
- Chunne ke baad wapas daalte hain: kuch do baar aate hain, kuch ek baar bhi nahi. Isi se rounds alag hote hain.
- Jin customers mein kuch nahi badla wo bhi chune jaate hain; wo bhi duniya ka hissa hain.

> **Note:** Seed ko report mein likho. Tab Lalita ke apne log use chalakar wahi number paa sakte hain, aur ye kisi bhi daleel se zyada bharosa deta hai.

## Hal tak pahuncho

### Example 1: ek zor se bolne wala customer

Gain 6, -1, -1 aur 0 hain, kul 4. Jis round mein zor wala customer nahi aata uska jod 0 ya kam hai. 4 mein se 4 baar chunne par ye karib teen mein se ek round mein hota hai, isliye naya version 95 percent se bahut kam baar jeetta hai.

**Kyun ye example?** 4 ka gain achha dikhta tha aur ek insaan par tika hai.

### Brute force

Har chune hue customer ke messages nayi list mein copy karo aur us par dono versions ko score karo. 300 messages aur 1000 rounds par wahi messages baar baar padhe jaate hain.

### Optimal

Round ko sirf jod chahiye, aur har customer usme hamesha utna hi laata hai. Isliye pehle har customer ka ek gain nikalo. Phir ek round `c` draws aur `c` jod hai. Ant mein poore numbers mein compare karo.

## Code likho

Input padho, `by_luck` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + r · c) per case hai aur extra space O(c) hai.

Aam galti: Messages ko chunna. Tab wo 40 naaraz messages lagbhag har round mein karib 40 baar aate hain, aur ek hi insaan test ka faisla kar deta hai.

**Un logon ko gino jo saboot dete hain, unki likhi lines ko nahi.**
