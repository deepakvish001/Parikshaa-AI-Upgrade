## Samasya

**Taps ki list ko har insaan ki aakhri baat mein badlo, phir faisla karo.**

```text
Input
2
{"step": {"amount": 600000, "asked_by": "Ravi", "two_from": 100000}, "people": {"Suresh": {"logins": ["suresh-phone", "suresh-office"], "up_to": 1000000}, "Meena": {"logins": ["meena"], "up_to": 50000}}, "events": [{"login": "suresh-phone", "say": "yes"}, {"login": "suresh-office", "say": "yes"}]}
{"step": {"amount": 600000, "asked_by": "Ravi", "two_from": 100000}, "people": {"Suresh": {"logins": ["suresh-phone", "suresh-office"], "up_to": 1000000}, "Meena": {"logins": ["meena"], "up_to": 50000}}, "events": [{"login": "suresh-phone", "say": "yes"}, {"login": "meena", "say": "yes"}]}

Output
{"by": ["Suresh"], "state": "wait"}
{"by": ["Meena", "Suresh"], "state": "go"}
```

Suresh ke do taps ek hi insaan hain, isliye pehla step rukta hai. Meena ke saath do log hain, aur ek ko amount approve karne ki ijaazat hai.

## Samasya samjho

- Logins darwaaze hain, ginte log hain.
- Maangne wale ke yes ki keemat kuch nahi, uske no ki keemat sab ke barabar.
- Edit ke baad sabko dobara dekhna hai.

> **Note:** Events hamesha ke liye rakho. March mein koi pooche ki is payment par kisne haan ki thi, to ye list hi jawab hai.

## Hal tak pahuncho

### Example 1: bank locker jo sirf do logon ki do chaabiyon se khulta hai

Do chahiye. Meena yes, Lata yes, phir edit, phir Lata yes. Sirf Lata ki baat bachi: wait. Meena dobara yes kehti hai: go.

**Kyun ye example?** Ye dikhata hai ki edit ek aur chakkar maangta hai, aur wahi chakkar is rule ka maqsad hai.

### Brute force

Har insaan ke liye events mein peeche jao jab tak uska koi login ya edit na mile. Isme wahi events har insaan ke liye dobara padhe jaate hain.

### Optimal

Login se insaan tak dict banao. Events par ek chakkar: edit sab baatein mitata hai, `"back"` ek hatata hai, baaki sab use badal dete hain. Phir no dekho, maangne wale ke bina yes dekho, aur sabse bada `up_to`.

## Code likho

Input padho, `big_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + e) per case hai aur extra space O(p) hai.

Aam galti: Yes events ginna. Tab do baar tap karne wala ek ghabraya hua insaan poori committee ban jaata hai.

**Do approvals ka matlab chaar aankhein hai, do taps nahi.**
