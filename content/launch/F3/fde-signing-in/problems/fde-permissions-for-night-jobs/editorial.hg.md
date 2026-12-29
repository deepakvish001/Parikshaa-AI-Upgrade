## Samasya

**Pata karo kaunsi calls mana hongi aur kam se kam kaunsi permissions se theek hoga.**

```text
Input
1
{"rules": [{"call": "GET /v1/clients/{client}/ledgers", "needs": ["ledgers.read"]}, {"call": "POST /v1/vouchers", "needs": ["vouchers.write"]}], "granted": "ledgers.read", "calls": ["GET /v1/clients/C104/ledgers?page=2", "POST /v1/vouchers", "GET /v1/bills"]}

Output
{"ask": ["vouchers.write"], "refused": ["POST /v1/vouchers"], "unknown": ["GET /v1/bills"]}
```

Sirf `POST /v1/vouchers` mein kuch missing hai, isliye ek hi word maangna hai. `GET /v1/bills` kisi rule mein nahi hai, aur koi nahi bata sakta ki use kya chahiye.

## Samasya samjho

- `needs` ka matlab uske saare words, koi ek nahi.
- `granted` poore words ka text hai, beech mein space.
- Jo call kisi rule se nahi milti wo mana nahi hai; wo `unknown` hai, aur Kabir ko manual padhna hoga.

> **Note:** "Safe rehne ke liye" sab kuch maangna hi wo aam wajah hai jiske kaaran client ka manager mana kar deta hai.

## Hal tak pahuncho

### Example 1: bills daalne aur list karne wala job

Hamare paas `tax.read` hai. `GET /v1/bills` ko `bills.read` chahiye: nahi hai. `POST /v1/bills` ko `bills.write` chahiye: nahi hai. Set mein ye do hain; `bills.read` to `bills.write` ke saath aata hai, isliye sirf `bills.write` maangna hai.

**Kyun ye example?** Ye dikhata hai ki list saari calls dekhne ke baad hi banti hai.

### Brute force

Har rule ko search pattern banao aur apne words mein har write ka read jod do. Phir har call ko saare patterns se milao. Jawab wahi aate hain, par patterns mein galti ki jagah zyada hai.

### Optimal

Rule aur call ko hissa dar hissa milao aur pehle milne wale rule par ruk jao. Phir ek chhota sawaal, "ye word us set mein covered hai kya", do baar kaam aata hai: jo hamare paas hai uske saath, aur baaki missing words ke saath.

## Code likho

Input padho, `check_access` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c · r · p) per case hai aur extra space O(c) hai.

Aam galti: Seedhe text par `"ledgers.read" in granted` likhna. Wo `ledgers.read.totals` par bhi true hai, aur job raat ke do baje fail hota hai.

**Poore words milao, aur request tabhi banao jab har call gin li ho.**
