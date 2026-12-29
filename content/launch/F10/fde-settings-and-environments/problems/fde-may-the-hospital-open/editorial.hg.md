## Samasya

**List ke har check ko sachchi state do, batao hospital khul sakta hai ya nahi, aur pehle kya theek karna hai.**

```text
Input
1
{"checks": [{"name": "database", "needs": [], "fresh_days": 7, "may_waive": false}, {"name": "sign_in", "needs": ["database"], "fresh_days": 7, "may_waive": false}, {"name": "sms", "needs": [], "fresh_days": 30, "may_waive": true}], "results": [{"check": "database", "day": "2026-06-01", "passed": true}], "waivers": [{"check": "sms", "until": "2026-06-30"}], "day": "2026-06-08"}

Output
{"first": ["sign_in"], "go": false, "states": {"database": "passed", "sign_in": "not_done", "sms": "waived"}}
```

Database 7 din purana hai aur 7 allowed hain, `sms` ka waiver lagta hai, aur `sign_in` ka koi result nahi, isliye karne ko wahi ek kaam hai.

## Samasya samjho

- Sirf sabse naya result bolta hai; pehle ka pass itihaas hai.
- `waiting` sabse pehle aata hai, kyunki tooti cheez ke upar ka pass kuch sabit nahi karta.
- `first` us check ko upar rakhta hai jo sabse zyada doosron ko chhudata hai.

> **Note:** Meeting mein `first` padhkar sunao, hari rows ka percentage nahi.

## Hal tak pahuncho

### Example 1: teen checks wali chhoti opening

`network` fail hua, `lab_link` ko wo chahiye aur wo pichhle hafte paas hua tha, `reports` ko `lab_link` chahiye. `network` `failed` rehta hai, `lab_link` apne pass ke bawajood `waiting` hai, aur `reports` bhi. `network` do ko rokta hai, isliye pehle wahi hai.

**Kyun ye example?** Beech wale check ke paas pass tha aur phir bhi uski koi ginti nahi.

### Brute force

Har check ko akele dekho, phir list par baar baar chalo aur checks ko `waiting` banao jab tak kisi round mein kuch na badle. Isme utne rounds lag sakte hain jitne checks hain.

### Optimal

Har check ka sabse naya result rakho, phir check ko uske zaroori checks ke baad hi tay karo, aur har jawab yaad rakho. Check ko jo kuch chahiye uska set isi raaste par badhta hai, aur in sets se `first` ki ginti milti hai.

## Code likho

Input padho, `go_live` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c * e + r + w) per opening, e the entries in all needs hai aur extra space O(c^2) hai.

Aam galti: List ko upar se neeche bharna. Check ko aise check ki zaroorat ho sakti hai jo neeche hai, aur uski state abhi pata nahi.

**Sheet ka hara rang ek daava hai jiski ek tareekh hai; wo tareekh poocho.**
