## Samasya

**Sabse zyada aane wale error se peeche us sabse pehle error tak chalo jo uski wajah ho sakta hai.**

```text
Input
1
{"calls": {"gateway": ["login", "vault"], "login": ["vault"]}, "usual": [["login", "slow answer"]], "lines": [{"at": "09:14:40", "service": "vault", "text": "disk full"}, {"at": "09:14:50", "service": "login", "text": "no key from vault"}, {"at": "09:14:55", "service": "login", "text": "slow answer"}, {"at": "09:15:02", "service": "gateway", "text": "login refused"}, {"at": "09:15:03", "service": "gateway", "text": "login refused"}, {"at": "09:15:03", "service": "login", "text": "no key from vault"}, {"at": "09:15:04", "service": "gateway", "text": "login refused"}], "reach": 30}

Output
{"first": {"at": "09:14:40", "service": "vault", "text": "disk full"}, "loudest": {"lines": 3, "service": "gateway", "text": "login refused"}}
```

Gateway ki pehli line login ki line tak aur vault ki bhari hui disk tak le jaati hai, pehle refused login se 22 second pehle.

## Samasya samjho

- `usual` lines kuch bhi ginne se pehle hat jaati hain.
- `reach` har kadam ke liye hai, poore raaste ke liye nahi.
- Jis service ka lena-dena nahi uski line tak hum kabhi nahi pahunchte, chahe wo kitni bhi pehle ki ho.

> **Note:** Nateeja ek shak hai, saboot nahi. Call par kaho: "Please 09:14:40 par vault ki disk dekhiye", aur uske maalik ko confirm karne do.

## Hal tak pahuncho

### Example 1: dheema zeher

Reach 60. Disk 09:00:00 par bharti hai, vault 09:00:50 par fail, login 09:01:40 par, gateway 09:02:30 par aur phir hazaar baar. Har kadam 50 second ka hai, poora raasta 150 ka.

**Kyun ye example?** Gateway se naapte to wajah reach ke bahar hoti.

### Brute force

Lines par nishaan lagao aur saari jodiyon par jao jab tak naya nishaan na aaye. Sahi hai, par har chakkar har jodi phir dekhta hai.

### Optimal

Usual lines hatao aur baaki ko service aur text se gino. Loudest error ki pehli line se shuru karo. List se ek line lo, reach ke andar uski apni service aur jinhe wo call karti hai unki saari lines dekho, aur nayi lines list mein daalo. Har line ek baar li jaati hai. Lines time ke kram mein hain, isliye dekhi hui sabse chhoti position jawab hai.

## Code likho

Input padho, `first_cause` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n²) per case hai aur extra space O(n) hai.

Aam galti: Din ka pehla error bata dena. 08:50 par fail hue printer ka isse koi lena-dena nahi.

**Loudest error batata hai kahan se shuru karna hai, aur pehla error kahan rukna hai.**
