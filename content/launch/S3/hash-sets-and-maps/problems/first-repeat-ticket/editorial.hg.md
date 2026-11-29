## Samasya

**Gate scanner `n` ticket numbers order me record karta hai. Wo pehla ticket print karo jo doosri baar scan hota hai, aur "pehla" us doosre scan ke time se tay hota hai. Agar koi ticket wapas nahi aata, to `NONE` print karo.**

```
Input:
8
4410 9027 3315 9027 4410 7781 3315 4410

Output:
9027
```

9027 scan 4 par dobara scan hota hai. 4410 sirf scan 5 par wapas aata hai, aur 3315 scan 7 par. To 9027 hi wo pehli copy hai jo guard dekhta hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Yahan "pehla" ka matlab hai pehla **doosra scan**, wo ticket nahi jiska pehla scan sabse pehle hua. Sample me 4410 9027 se pehle scan hua, par wapas 9027 pehle aaya.

Statement ko tod kar dekho:

- **Scans ko order me chalo**, scan 1 se scan `n` tak.
- **Har scan par ek hi sawaal poochho:** "Kya ye number maine pehle dekha hai?"
- **Jab pehli baar jawab haan ho, ruk jao** aur wo number print karo.
- **Agar walk bina kisi haan ke khatam ho, to `NONE` print karo.**

Hal ka dhaancha:

```
scans in order -> "seen before?" for each one -> the first yes, or NONE
```

### Input ke sawaal

- Kitne scans? **1 se 10^5.**
- Ticket number kitna bada? **1 se 10^18.** Ye `int` se bahut aage hai, jo lagbhag 2.1 · 10^9 par ruk jata hai. C++ me `long long` lo, Java me `long`.
- Kya ek ticket 3 ya zyada baar aa sakta hai? **Haan.** Hamare liye sirf uska doosra scan maayne rakhta hai.

### Output ke sawaal

- Ek line: ek ticket number, ya shabd `NONE`.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** 4410 9027 3315 9027 4410 7781 3315 4410 → `9027`.

**Kyun ye example?** 4410 3 baar scan hota hai, kisi bhi aur ticket se zyada. Jo program sabse zyada aane wala ticket print karta hai wo 4410 bolega. Par guard ko 9027 ki copy pehle milti hai, scan 4 par.

**Example 2:** 12 7 5 31 → `NONE`.

**Kyun ye example?** Har number naya hai, to walk bina repeat ke khatam hota hai. Program ko phir bhi kuch print karna hai: shabd `NONE`.

**Example 3:** 1000000000000000000 25 999999999999999999 1000000000000000000 → `1000000000000000000`.

**Kyun ye example?** Numbers me 18 aur 19 digits hain. `int` inhe nahi rakh sakta, aur 2 bade numbers sirf aakhri digit me alag hain.

Observations:

- Ab tak scan hue har number ko yaad rakhna hai. List unhe yaad rakhti hai, par list check karne ka matlab poori list chalna hai.
- Purane numbers ka order hume kabhi nahi chahiye, bas "kya `x` unme hai?". Hash set theek isi sawaal ka jawab deta hai.
- Jis pal repeat mile, hum ruk sakte hain. Uske baad ke scans jawab nahi badal sakte.

### Brute force

Har scan `j` ke liye, har pehle wale scan `i` ko peeche dekho. Pehla `j` jo kisi pehle wale `i` se match kare, wahi jawab deta hai.

```
for j = 0 .. n-1:
    for i = 0 .. j-1:
        if a[i] == a[j]: print a[j] and stop
print NONE
```

Ye sahi hai, par dheema. Jab koi ticket repeat nahi hota, ye lagbhag n² / 2 comparisons karta hai. 10^5 scans ke liye ye 5 · 10^9 comparisons hain, aur C++ me hamare tests par lagbhag 2 seconds lagte hain. Limit 1 second hai.

### Optimal

Ek hash set `seen` rakho. Har scan par set se poochho; agar number wahan nahi hai, to use daal do.

```
seen = empty set
for each t in order:
    if t is in seen: print t and stop
    add t to seen
print NONE
```

Hash set "kya `t` mujhme hai?" ka jawab average O(1) time me deta hai. Wo hash function se number ko ek slot me badalta hai aur sirf us slot ko dekhta hai. Worst case me bahut saare numbers ek slot me gir sakte hain aur ek lookup O(n) ban jata hai. Iske liye dhyan se banaye inputs chahiye, aur aage ka ek chapter dikhata hai ki unse kaise bachein. Normal data par poora walk O(n) hai.

- **C++:** `unordered_set<long long> seen;`. `seen.count(t)` se poochho, jo 0 ya 1 lautata hai aur kabhi kuch add nahi karta. Phir `seen.insert(t)`. Pehle `seen.reserve(2 * n)` call karne se set baar baar badhne se bachta hai.
- **Java:** `HashSet<Long> seen = new HashSet<>();` ke saath `seen.contains(t)` aur `seen.add(t)`. Har `long` ek `Long` object me box hota hai. Isme memory aur time lagta hai, par 10^5 objects theek hain.

Ab lalchaane wala galat mod. "Jawab wo ticket hai jo repeat hota hai", to ek jaldi wala program map se har ticket ginta hai aur sabse zyada aane wala print karta hai. **Lekin ye galat jawab deta hai!** Example 1 me ye 4410 print karta hai, kyunki 4410 ke 3 scans hain. Sawaal time ka hai: kaunsi copy gate par pehle pahunchti hai. Counts ye nahi bata sakte.

> **Note:** Count map bhool jata hai ki cheezein **kab** hui. Agar sawaal me "pehla" shabd hai, to input ko order me chalo aur pehli ghatna par ruko.

Doosra galat mod type ka hai. Student ticket ke liye `int t` likhta hai. C++ me extra digits kat jaate hain: sirf neeche ke 32 bits bachte hain. Phir 7 aur 4294967303 (yaani 7 + 2^32) ek hi ticket lagte hain, aur program aisa repeat batata hai jo hua hi nahi. Java me 19 digit ke number par `Integer.parseInt` exception phenkta hai.

> **Note:** Java ka `StreamTokenizer` har number ko `double` ki tarah padhta hai. `double` lagbhag 15 se 16 exact digits rakhta hai, to 999999999999999999 aur 10^18 barabar nikal sakte hain. Bade `long` values ke liye digits khud padho.

JavaScript me bhi yahi dikkat hai. `Number` sirf 2^53 tak exact hai, lagbhag 9 · 10^15. To hamara JavaScript har ticket ko string rakhta hai. Input me leading zeros nahi hain, to 2 barabar tickets hamesha same text hote hain.

## Code likho

Pehle sanity checks:

- Kya ticket 64-bit type (`long long`, `long`) me hai?
- Kya lookup insert se **pehle** aata hai? Agar pehle insert karoge, to har ticket khud ko hi dhoondh lega.
- Kya program pehle repeat par ruk jata hai?
- Kya loop bina repeat ke khatam hone par `NONE` print hota hai?

[[code-tabs]]

C++ `unordered_set<long long>` ko `count` aur `insert` ke saath use karta hai. Java har `long` ko digit by digit padhta hai aur `HashSet<Long>` use karta hai. Python `int` ka `set` use karta hai. JavaScript strings ka `Set` use karta hai. C ki library me hash set nahi hai, to wo ek chhota sa khud banata hai: 2^19 slots ki table, open addressing ke saath.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Dekho `seen` har scan par 1 ticket se badhta hai, jab tak 9027 doosri baar nahi aata.

[[visual:first-repeat-dry-run]]

**Time complexity:** average O(n): har scan 1 lookup aur zyada se zyada 1 insert karta hai, dono average O(1). Brute force O(n²) tha.

**Space complexity:** set ke liye O(n).

Dilchasp observations:

- **Set sirf "pehle dekha?" ke jawab rakhta hai, aur kuch nahi.** Na counts, na positions. Is problem ko bas itna hi chahiye.
- **Jaldi rukna muft ki speed hai.** Scan 4 par repeat ho to hum scan 4 ke aage kabhi nahi padhte.
- **Lookup aur insert ka order maayne rakhta hai.** Pehle poochho, phir daalo.

Aam galtiyan:

- Pehle repeat ki jagah sabse zyada aane wala ticket print karna.
- Tickets ko `int` me rakhna, ya `double` ke through padhna.
- Scans ke har pair ko compare karna: O(n²).

Is chapter ke related problems: `distinct-visitor-count` (wahi set, par aakhir me usme jo hai use ginte ho) aur `duplicate-within-k` (repeat tabhi ginta hai jab 2 scans paas hon).

Interview follow-ups:

- **Agar hume wo ticket chahiye jiska pehla scan saare repeat hone wale tickets me sabse pehle hai?** Tab ek walk kaafi nahi. Pehle map se har ticket gino, phir dobara chalo aur pehla ticket print karo jiska count kam se kam 2 ho. Example 1 me ye 4410 deta hai.
- **Agar memory kam ho?** (number, position) pairs ki copy sort karo. Barabar numbers padosi ban jaate hain, aur har number ki doosri position uske repeat ka time hai. Sabse chhota lo. Ye bina hash set ke O(n log n) hai.

**Revision card:** pehla repeat: order me chalo, `if (seen.count(t))` ruko, warna `seen.insert(t)`. 64-bit tickets (`long long`, `long`, JS me strings). Sabse zyada aane wala alag sawaal hai (WA); saare pairs compare karna O(n²) hai (TLE); `int` number ko kaat deta hai (WA).

**Pehle set se poochho, phir daalo, aur pehle haan par ruk jao.**
