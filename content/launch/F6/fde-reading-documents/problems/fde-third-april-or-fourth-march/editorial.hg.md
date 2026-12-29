## Samasya

**Poore kaagaz se pata karo ki uska likhne wala dates aur numbers kaise likhta hai, aur pata na chal sake to wahi kaho.**

```text
Input
2
{"dates": ["17/04/2026", "05.05.26", "2026-04-20"], "numbers": ["1.040,750", "860"], "received": "2026-05-20"}
{"dates": ["04-17-2026"], "numbers": ["2,500.125"], "received": "2026-05-02"}

Output
{"dates": ["2026-04-17", "2026-05-05", "2026-04-20"], "numbers": [1040750, 860000]}
{"dates": ["2026-04-17"], "numbers": [2500125]}
```

Kaagaz 1 mein 17 dates ki aadat dikhata hai. 5 May uske bina bhi pakki hoti, kyunki day aur month barabar hain.

## Samasya samjho

- Dates ki do aadatein, numbers ki do, aur har list par ek faisla.
- Ek hi text jise aadat padh na sake, us aadat ko kaat deta hai.
- `None` achha jawab hai: wo ek field insaan ke paas bhejta hai, galat date port par nahi.

> **Note:** Aksar supplier ke purane kaagaz bhi aadat dikhate hain. Tab use supplier ke saath save kar sakte hain.

## Hal tak pahuncho

### Example 1: teen weights

Weights hain `1,200`, `800` aur `75,5`. Fraction se pehle dot maano to `75,5` padha nahi jaata: group mein teen digits chahiye. Comma maano to teeno padhe jaate hain. Isliye `1,200` 1.2 kg hai, yaani 1200 hazaarve hisse.

**Kyun ye example?** Isme dikhta hai ki ek alag sa number us number ka matlab badal deta hai jo saaf lag raha tha.

### Brute force

Characters par haath se chalo, apna calendar rakho, aur text aadat ko tode to aadat kaat do. Jawab wahi hai, bas galti karne ke liye code bahut zyada hai.

### Optimal

Dates ke liye ek reader likho aur numbers ke liye ek, dono aadat ko argument mein lein aur jo ho nahi sakta uske liye `None` dein. Ek aur function dono ka baaki kaam karta hai: list ko har aadat se padho, bina `None` wali readings rakho, aur unhe jagah jagah milao.

## Code likho

Input padho, `read_paper` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d + k) per case, d dates and k numbers hai aur extra space O(d + k) hai.

Aam galti: Har date ke liye alag se pehle day first aur wo na chale to month first try karna. Tab ek hi kaagaz do aadaton se padha jaata hai.

**Ye poocho ki likhne wale ka matlab kya hai, ye nahi ki text ka matlab kya kya ho sakta hai.**
