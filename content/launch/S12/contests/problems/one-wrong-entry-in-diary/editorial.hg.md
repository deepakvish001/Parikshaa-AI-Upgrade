## Samasya

**Diary ki wo positions gino jinhe hataane par bachi diary recording me order me milti hai.**

```text
Input       Output
4 5         2
3 1 2 4
3 2 1 4 9
```

Pehle sample me sirf codes 1 aur 2 kaate ja sakte hain, kyunki recording me yahi do ulte order me hain. Jawab 2 hai.

## Samasya samjho

- Rakhi entries usi order me milni chahiye, lagataar nahi.
- Choices positions hain, to same code alag-alag gine jaate hain.
- Diary pehle se fit ho, to har position gini jaati hai.

> **Note:** Aage wale hisse ko jitna jaldi ho match karna hamesha safe hai, aur peeche wale ko jitna der se ho.

## Hal tak pahuncho

### Example 1: beech me ek bhatki entry

Diary 1 9 2 aur recording 1 5 2 lo. Aage wale hisse 1 ko ek call chahiye, aur 9 ke baad wala hissa teesri call se shuru hota hai. Overlap nahi, to 9 kaatna chalta hai. 1 ya 2 kaatne par 9 bacha rehta hai, to jawab 1 hai.

**Kyun ye example?** Isme dikhta hai ki dono hisse ulte siron se rakhe jaate hain.

### Brute force

Har entry kaatkar baaki ko dobara match karo. 60000 entries aur calls par ye billions of steps hain.

### Optimal

Recording ko ek baar left se padho aur note karo ki diary ka har prefix kitni calls ke baad poora hota hai. Ek baar right se padho aur note karo ki har suffix der se der kahan shuru hota hai. Entry i tabhi kat sakti hai jab usse pehle ka prefix, uske baad ke suffix ke shuru hone se pehle khatam ho.

## Code likho

Input padho, `strikeChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-wrong-entry-in-diary-run]]

Time complexity O(n + m) hai aur extra space O(m) hai.

Aam galti: sirf wahi pehli entry kaatna jahan greedy match atak jaata hai. Usse pehle ki entry bhi raasta khol sakti hai.

**Ek item delete karna ho to sabse accha prefix aur sabse accha suffix jodo.**
