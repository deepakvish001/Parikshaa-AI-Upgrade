## Samasya

**Ek school reunion me har 2 log aapas me theek ek baar haath milate hain. Har reunion ke liye, jisme `n` log hain, kul handshakes ki ginti print karo. Reunions 10^4 tak hain, aur `n` 2 · 10^9 jitna bada ho sakta hai.**

```
Input:
3
1
4
7

Output:
0
6
21
```

1 insaan ke paas milne ke liye koi nahi, isliye jawab 0 hai. 4 log hon to unhe A, B, C aur D bolo. Jodiyan hain AB, AC, AD, BC, BD aur CD: 6 handshakes. 7 log hon to 21 handshakes.

Ye chapter kisi trick ke baare me nahi, kaam karne ke tareeke ke baare me hai. Hum uske 4 steps order me follow karenge: samjho, plan karo, code karo, jaancho. Samasya aasaan hai, isliye har step saaf dikhega.

## Samasya samjho

**Step 1: samjho.** Code ke baare me sochne se pehle samasya ko apne shabdon me dobara bolo.

> **Note:** Achha restatement chhota hota hai. Yahan wo hai: "`n` logon se kitni jodiyan ban sakti hain, ginti karo". Handshake bas ek jodi hai.

Statement ko tod kar dekho:

- **Har 2 log theek ek baar haath milate hain.** To A ka B se aur B ka A se milna ek hi handshake hai. Order matter nahi karta.
- **Koi apne aap se haath nahi milata.** To A ka A se milna nahi gina jaata.
- **Kai reunions.** Kul `t` sawaal hain, har line me ek jawab.

### Input ke sawaal

- `n` kitna chhota ho sakta hai? **1.** Tab jawab 0 hai.
- `n` kitna bada ho sakta hai? **2 · 10^9.** Yahi number tareeka tay karta hai.
- Kitne reunions? **10^4 tak.**

### Output ke sawaal

- Sabse bada jawab kitna? `n` = 2 · 10^9 par lagbhag 2 · 10^18.
- Kya ye 32-bit `int` me aata hai? **Nahi.** `int` me zyada se zyada 2147483647 aata hai, lagbhag 2.1 · 10^9.
- Kya ye `long long` (C++) ya `long` (Java) me aata hai? **Haan.** Unme lagbhag 9.2 · 10^18 tak aata hai.

Limits padhne se code se pehle hi 2 baatein pata chal gayi. Tareeka `n` tak loop nahi chala sakta, aur jawab ko 64 bit chahiye.

## Hal tak pahuncho

**Step 2: plan karo.** Chhote examples haath se karo, edge cases dhoondho, brute force likho, aur phir ek observation dhoondho.

**Example 1:** `n = 1` → 0.

**Kyun ye example?** Ye sabse chhota input hai. Jo formula yahan 1 ya negative number de, wo galat hai.

**Example 2:** `n = 4` → 6.

**Kyun ye example?** Ye itna chhota hai ki har jodi haath se likh sakte hain, isliye jawab par poora bharosa hai.

**Example 3:** `n = 50000` → 1249975000.

**Kyun ye example?** Jawab `int` me aata hai, par product 50000 · 49999 = 2499950000 nahi aata. Ye is samasya ka sabse aam bug pakadta hai.

Is step me mile edge cases:

- `n = 1`: koi handshake nahi.
- `n = 2`: theek 1 handshake.
- `n` = 46342: pehla `n` jahan n · (n − 1) `int` me nahi aata.
- `n` = 65537: pehla `n` jahan jawab khud `int` me nahi aata.
- `n` = 2 · 10^9: sabse bada jawab, lagbhag 2 · 10^18.

### Brute force

Jodiyan ek ek karke gino. Logon ko 0 se n − 1 tak number do. Insaan `a` apne baad wale har insaan `b` se haath milata hai:

```
count = 0
for a in 0 .. n-1:
    for b in a+1 .. n-1:
        count = count + 1
```

Ye saaf taur par sahi hai, isiliye pehle yahi likhte hain. Par isme lagbhag n²/2 steps lagte hain. `n` = 2 · 10^9 par ye 2 · 10^18 steps hain. Computer ek second me lagbhag 10^8 simple steps karta hai, to ye saikdon saal chalega.

### Optimal

**Observation:** logon ko ek ek karke aane do aur naye handshakes gino. 1st insaan 0 haath milata hai, 2nd 1, 3rd 2, aur aakhri wala n − 1. To jawab hai 0 + 1 + 2 + … + (n − 1).

Ab dono kinaron se terms ki jodi banao: 0 ke saath n − 1, phir 1 ke saath n − 2, aur aise hi aage. Har jodi ka jod n − 1 hai, aur jodiyan n/2 hain. To sum hai n · (n − 1) / 2.

Ise dekhne ka doosra tareeka bhi hai. `n` me se har insaan n − 1 haath milata hai, to n · (n − 1) milta hai. Par isme har handshake do baar gina gaya, dono taraf se ek ek baar. Isliye 2 se divide karte hain.

`n = 4` se jaancho: 4 · 3 / 2 = 6. Sahi. `n = 7` se jaancho: 7 · 6 / 2 = 21. Sahi.

Ek lalchane wala galat raasta hai "sab sabse milte hain, to jawab n · n / 2". **Lekin ye galat jawab deta hai!** `n = 4` par ye 8 deta hai, 6 nahi. n · n me har insaan ka apne aap se haath milana bhi gina jaata hai. Sudhaar hai n − 1, n nahi.

> **Note:** Kya n · (n − 1) hamesha even hai? Haan. Lagataar 2 numbers me se ek hamesha even hota hai. Isliye 2 se division exact hai, aur integer division kuch nahi khota.

## Code likho

**Step 3: code karo.** Plan ko chhote, saaf tukdon me badlo. Pehle pseudocode:

```
read t
repeat t times:
    read n
    print handshakes(n)

handshakes(n):
    return n * (n - 1) / 2
```

Saaf naam wala helper function main loop ko chhota rakhta hai. Type karne se pehle ye jaanch lo:

- Kya `n` **64-bit** variable me padha gaya? C++ me `int n; long long ans = n * (n - 1) / 2;` ab bhi galat hai. Product pehle `int` me banta hai aur baad me `long long` me copy hota hai. `n` ko `long long` banao, ya `1LL * n * (n - 1) / 2` likho.
- Java me bhi yahi niyam hai. `n` ko `long` banao, ya `(long) n * (n - 1) / 2` likho.
- JavaScript me 4 · 10^18 2^53 se upar hai, isliye `BigInt` lo.
- Kya division guna ke **baad** ho raha hai? `n / 2 * (n - 1)` odd `n` par aadha hissa kho deta hai.
- Kya output ek string me banakar ek baar print ho raha hai? 10^4 lines ke saath isse program tez rehta hai.

[[code-tabs]]

> **Note:** Python ke integers kabhi overflow nahi hote, isliye Python code bilkul pseudocode jaisa dikhta hai. C++ aur Java me type bhi jawab ka hissa hai.

## Jaancho aur seekho

**Step 4: jaancho.** Pehle samples chalao. Phir step 2 ke edge cases chalao. Phir stress test karo: ek chhota generator 1000 tak ke kai random `n` banata hai, aur har ek par brute force aur tumhare tez code ka jawab milate ho. Koi bhi farak bug dikhata hai, saath me debug karne ke liye ek chhota input bhi.

Chalo code ko 3 reunions par dekhte hain, jinme 1, 4 aur 5 log hain.

[[visual:handshake-dry-run]]

**Time complexity:** har reunion O(1), to kul O(t). Brute force har reunion O(n²) tha.

**Space complexity:** output ke alawa O(1).

Har step se kya mila:

- **Samjho** ne "handshakes" ko "jodiyan" bana diya.
- **Plan** ne 46342 par overflow pakda, aur ek observation se formula diya.
- **Code** ne helper aur 64-bit type use kiya.
- **Jaancho** ne formula ko brute force se milaya.

Aam galtiyan:

- `n * (n - 1)` ko 32-bit `int` me nikaalna.
- n · n / 2 lena, jo har insaan ka apne aap se milna bhi ginta hai.
- `n` bahut bada ho tab bhi saari jodiyon par loop chalana.

Is chapter ke related problems: `chocolate-break-count` (ek aur ginti jo ek observation se milti hai) aur `alternate-sign-total` (lamba sum, chhota formula).

Interview follow-ups:

- Agar 2 teams hon, aur sirf alag teams ke log haath milayein? Tab team sizes a aur b ke liye jawab a · b hai.
- Agar `n` 10^10 tak ho sake? Tab n · (n − 1) lagbhag 10^20 hai, 64 bit se upar. Jawab bhi, lagbhag 5 · 10^19, bahut bada hai. C++ me `__int128` ya Java me `BigInteger` chahiye.

**Pehle limits padho: unhone ek line likhne se pehle hi tareeka aur type dono bata diye.**
