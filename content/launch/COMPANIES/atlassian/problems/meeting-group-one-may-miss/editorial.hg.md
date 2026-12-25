## Samasya

**Har request ke liye wo sabse deep group dhoondo jisme zyada se zyada ek ko chhodkar saare bulaye gaye log hon.**

```text
Input         Output
7 1           2
1 1 2 2 3 3
4 4 5 4 7
```

Groups 4 aur 5 group 2 ke andar hain, aur group 7 nahi hai. Group 7 wale ko chhodne par group 2 milta hai, jabki baaki har choice group 1 deti hai.

## Samasya samjho

- Request apne groups ki list hai, aur repeat hone wale numbers alag log hain.
- Group apne neeche ke sabko contain karta hai.
- `k = 2` par jo group kisi ek ko rakhe wo chalega, isliye zyada deep apna group jeetta hai.

> **Note:** Agar pata ho ki bahar kaun hai, to jawab baaki logon ka aam common ancestor hai.

## Hal tak pahuncho

### Example 1: doosre wing se ek mehmaan

Group 3, 2 ke andar hai jo 1 ke andar hai, aur group 4 seedha 1 ke andar; log 3, 3 aur 4 me hain. 4 wale ke bina jawab 3 hai. 3 wale kisi ke bina jawab 1 hai. To hum 3 print karte hain.

**Kyun ye example?** Ek insaan door hai, aur teeno ka seedha common ancestor poora office de deta.

### Brute force

Har insaan ko chhodo, phir baaki sabki chains ka common hissa lo. Bade `k` wali ek request par `k²` chain ka kaam hota hai, bahut slow.

### Optimal

`before` ko position `i` se pehle wale logon ka common ancestor rakho, aur `after[i+1]` ko uske baad walon ka. Dono ko jodne se insaan `i` ko chhodne ka jawab ek hi common ancestor call me milta hai. Sabse deep result rakho, aur barabar depth par chhota number. Common ancestor ke liye ek ek parent chadhna lambi chain par slow hai; heavy paths ya jump tables har call ko logarithmic banate hain.

## Code likho

Input padho, `homeGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meeting-group-one-may-miss-run]]

Time complexity O(n + S log n), S is the sum of all k hai aur extra space O(n) hai.

Aam galti: Sabse upar wale group ke insaan ko chhodna. Bahar wala doosri branch me bahut neeche bhi ho sakta hai.

**Jab ek item chhod sakte ho, to prefix aur suffix results se har chhodna sasta ho jata hai.**
