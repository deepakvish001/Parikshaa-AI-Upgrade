## Samasya

**Pehle `need` titles jama karo, chahe archive maange gaye se kam bheje.**

```text
Input
2
{"need": 2, "archive": ["River 1804", "Salt road", "Fort 1790"], "gives": [50]}
{"need": 5, "archive": ["River 1804", "Salt road", "Fort 1790"], "gives": [50]}

Output
{"asked": [[0, 2]], "maps": ["River 1804", "Salt road"]}
{"asked": [[0, 5]], "maps": ["River 1804", "Salt road", "Fort 1790"]}
```

Case 1 mein ek call do maps le aati hai. Case 2 mein archive ke paas teen hi maps hain aur wo `more` se ye bata deta hai.

## Samasya samjho

- Chhota jawab ant nahi hai; `more` ka `false` hona ant hai.
- `skip` tumhare paas ke maps ginta hai, maange hue nahi.
- Kaafi maps haath mein hon to ruk jao, `more` kuch bhi kahe.

> **Note:** Bahut se asli servers ki chupchaap ek limit hoti hai, jaise ek jawab mein 100 rows, jo sirf chhote aksharon mein likhi hoti hai.

## Hal tak pahuncho

### Example 1: 7 maps chahiye, jawab 4, 2 aur 5 ke

`[0, 7]` maango, 4 aate hain. `[4, 3]` maango, 2 aate hain. `[6, 1]` maango, 1 aata hai. Ho gaye 7.

**Kyun ye example?** Har jawab ke baad dono numbers badalte hain, aur dono sirf list se nikalte hain.

### Brute force

Kaagaz par archive ki list ko `need` par kaato aur dekho ki jawab use kaise baantte hain. Client ye nahi kar sakta: kitna aaya, ye use jawab se hi pata chalta hai.

### Optimal

Loop chalao jab tak kuch baaki hai aur archive ke paas aur hai. Jitne baaki hain utne maango, aur jitne paas hain utne chhodo. Jo aaya use jodo aur `more` yaad rakho. Aur kuch yaad nahi rakhna, isliye kuch bigad bhi nahi sakta.

## Code likho

Input padho, `first_maps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(need) per case hai aur extra space O(need) hai.

Aam galti: `skip` mein `take` jodna. 100 ki jagah 40 aane par 60 maps kabhi dikhte hi nahi, aur koi error nahi batata.

**Jitna aaya wahan se aage badho, aur server kahe tab ruko.**
