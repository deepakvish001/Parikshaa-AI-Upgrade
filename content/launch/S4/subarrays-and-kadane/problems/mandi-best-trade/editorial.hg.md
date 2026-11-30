## Samasya

**`n` dino me har din aalu ke 1 lot ka daam `p[1..n]` diya hai. Din `a` par khareedkar kisi baad ke din `b` par bechne ka sabse bada profit `p[b] - p[a]` dhoondho. Agar koi trade paisa nahi kamata, to 0 print karo.**

```
Input:
7
1200 1500 900 1300 1000 1400 800

Output:
500
```

Rafiq bhai din 3 par 900 me khareedte hain aur din 6 par 1400 me bechte hain, 500 ka profit. Koi doosri dino ki jodi isse behtar nahi. List me sabse ooncha daam 1500 hai aur sabse neecha 800, 700 ka fark, par 800 din 7 par aata hai, 1500 ke baad. Lot khareedne se pehle becha nahi ja sakta, to 700 asli trade nahi hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki trade kya hai, aur jab trade karna bura idea ho tab kya print karte hain.

Trade **2 din hai, ek khareed ka din `a` aur ek bechne ka din `b`, jahan `a < b`**. Uska profit `p[b] - p[a]` hai. Baaki statement kuch chhote niyamon me badal jaata hai:

- **Dino ka kram maayne rakhta hai.** Khareed ka din pehle aana chahiye. Yahi is problem ko "sabse ooncha minus sabse neecha" se zyada banata hai.
- **Ek hi din trade nahi hai.** `a = b` vaise bhi 0 kamaata, to wo jawab kabhi nahi badalta, par ye batata hai ki trade ko kam se kam 2 din chahiye.
- **Trade na karna allowed hai.** Agar har trade nuksaan kare, to Rafiq bhai bahar rehte hain, aur jawab 0 hai. To jawab kabhi negative nahi hota.
- **Hum sirf profit print karte hain,** din nahi. Agar kai trades sabse acche profit tak pahunchte hain, to koi bhi theek hai, kyunki number same hai.

Kitne trades hain? Khareed ke din `a` ke liye `n - a` baad ke din hain, to kul `(n - 1) + (n - 2) + ... + 0 = n · (n - 1) / 2` jode. `n = 7` par ye 21 jode hain. `n = 2 · 10^5` par lagbhag `2 · 10^10`.

Hal ka dhaancha, hal jaanne se pehle:

```
read p -> for each pair a < b: profit p[b] - p[a] -> keep the largest, but at least 0 -> print it
```

> **Note:** Code se pehle poochho: "Agar sabse accha bhi nuksaan ho to?" aur "Agar sirf 1 din ho to?" Yahan dono ka jawab same hai, 0, kyunki trade na karna allowed hai. Yahi tumhare best ki shuruaati value tay karta hai.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.** 1 din par koi trade mumkin nahi.
- Ek daam kitna bada? **1 se 10^9 tak.** Daam positive hain. 2 dino ka daam same ho sakta hai.
- Kya daam sorted hain? **Nahi.** Wo dino ke kram me hain, aur kram maayne rakhta hai.

### Output ke baare me sawaal

- Kya jawab negative ho sakta hai? **Nahi.** Sabse chhota jawab 0 hai.
- Wo kitna bada ho sakta hai? **10^9 se kam:** zyada se zyada `10^9 - 1`, 1 par khareedkar 10^9 par bechna. Ye `int` me aa jaata hai, aur har rozana badlaav bhi, jo `-(10^9 - 1)` aur `10^9 - 1` ke beech hai. To yahan overflow ka jaal nahi hai. Hamare references phir bhi 64-bit numbers use karte hain, jiska koi kharcha nahi.
- Kya kai output sahi ho sakte hain? **Nahi.** Hum ek number print karte hain, aur sabse bada profit 1 number hai.

Chhote sawaal, par har ek code badalta hai: shuru ka 0, `a < b` ka kram, aur numbers ka size.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7`, daam `1200 1500 900 1300 1000 1400 800` → `500`.

**Kyun ye example?** Daam kai baar upar-neeche jaate hain. Sabse accha khareed ka din (din 3) din 1 nahi hai, aur sabse neecha daam (din 7) sabse oonche (din 2) ke baad aata hai, to "max minus min" galat 700 deta hai. Ye itna chhota hai ki dimaag me ho jaaye.

**Example 2:** `n = 5`, daam `2100 1900 1900 1700 1500` → `0`.

**Kyun ye example?** Daam kabhi nahi badhta. Har trade nuksaan karta hai ya 0 kamaata hai (din 2 aur 3 ka daam same hai). Jawab 0 hai kyunki Rafiq bhai trade nahi karte. Jo hal ye bhoolta hai wo ek negative number print karta hai, jaise -200.

**Example 3:** `n = 6`, daam `800 1100 1600 500 900 1000` → `800`.

**Kyun ye example?** Sabse sasta din, din 4 par 500, ek jaal hai: uske baad daam sirf 1000 tak chadhta hai, 500 ka profit. Sabse accha trade pehle khareedta hai, 800 par, aur din 3 par 1600 me bechta hai. To "sabse kam daam par khareedo" bhi galat hai; hume chahiye "bechne ke din se **pehle** ka sabse kam daam".

Chalo Example 1 par index 0 se shuru karte hain, seedhe tareeke se: ek khareed ka din fix karo aur har baad ka bechne ka din aazmao.

- Din 1 par 1200 me khareedo: becho to 300, -300, 100, -200, 200, -400. Best 300.
- Din 2 par 1500 me khareedo: -600, -200, -500, -100, -700. Best -100.
- Din 3 par 900 me khareedo: 400, 100, 500, -100. Best 500.
- Din 4 par 1300 me khareedo: -300, 100, -500. Best 100.
- Din 5 par 1000 me khareedo: 400, -200. Best 400.
- Din 6 par 1400 me khareedo: -600.
- Din 7 par khareedo: koi baad ka din nahi.

Sabme sabse accha 500 hai, din 3 par khareedkar din 6 par bechna. Yahi shabdon me brute force hai.

Ab din 3 se din 6 ke trade ko alag tareeke se dekho. Daam 900 → 1300 → 1000 → 1400 jaata hai. Rozana badlaav `+400`, `-300`, `+400` hain. Unka jod `+500` hai, theek profit. Ye kismat nahi hai:

```
p[b] - p[a] = (p[a+1] - p[a]) + (p[a+2] - p[a+1]) + ... + (p[b] - p[b-1])
```

Har beech ka daam ek baar `+` ke saath aur ek baar `-` ke saath aata hai, to kat jaata hai, aur sirf `p[b] - p[a]` bachta hai.

Observations:

- **Trade rozana badlaavon ka ek block hai.** `i = 2..n` ke liye `d[i] = p[i] - p[i - 1]` ke saath, din `a` par khareedkar din `b` par bechne se `d[a + 1] + ... + d[b]` milta hai, lagaatar badlaavon ka ek block.
- **To sabse accha trade badlaavon ka sabse accha block hai,** jo lesson ka maximum subarray problem hai.
- **Block khaali bhi ho sakta hai,** jiska matlab "trade mat karo" hai aur wo 0 kamaata hai. 0 ki seema yahin se aati hai.
- **Hume har daam padhna padega,** kyunki sabse accha trade kahin bhi ho sakta hai. O(n) neeche ki seema hai.

### Brute force

Seedha tareeka har jodi aazmata hai.

```
best = 0
for a = 1 to n:
    for b = a + 1 to n:
        best = max(best, p[b] - p[a])
print best
```

Ye saaf sahi hai: ye har trade dekhta hai, sirf `a < b` ke saath, aur `best` 0 se shuru hota hai, trade na karne ka profit. 1 din par andar ka loop kabhi nahi chalta aur ye 0 print karta hai.

Ye kitna dheema hai? Ye `n · (n - 1) / 2` jode dekhta hai. `n = 2 · 10^5` par ye lagbhag **2 · 10^10 jode** hain. Tez C++ bhi lagbhag 10^9 seedhe kadam per second karta hai, to isse 10 second se kaafi zyada chahiye, aur limit 1 second hai. Hamare lambe tests theek `n = 2 · 10^5` use karte hain taaki ye jodi wala loop sach me time se bahar ho. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jab dikhe "`a < b` ke saath 2 positions chuno" aur jawab sirf 2 values par nirbhar ho, to aksar 1-pass hal hota hai: `b` ko baayen se daayen chalao aur `b` se pehle ke dino ke baare me wo 1 cheez yaad rakho jo chahiye.

### Optimal

Humne trade ko rozana badlaavon ke block me badal diya. Ab badlaavon par **Kadane** chalao, lesson ka "naye sire se shuru karo ya aage badhao" niyam. Maan lo `cur` us trade ka sabse accha profit hai jo **aaj bechta hai**, din `i` par:

```
d = p[i] - p[i - 1]
if cur < 0:  cur = d          // every earlier buy day is in loss: buy yesterday instead
else:        cur = cur + d    // keep the same buy day; today's change is added
best = max(best, cur)         // best starts at 0: not trading
```

Mandi me "naye sire se shuru" ka kya matlab hai? `cur < 0` kehta hai: kal bechne wala sabse accha trade nuksaan me tha, to kal ka daam har pehle ke daam se kam hai. Tab aaj bechne ke liye sabse accha khareed ka din khud kal hai, aur profit sirf aaj ka badlaav hai, `d`. "Aage badhao" ka matlab: kal ke sabse acche trade wala khareed ka din rakho, aur aaj ka badlaav profit ko `d` se hilaata hai.

Chalo Example 1 chalaate hain. Daam `1200 1500 900 1300 1000 1400 800` hain, to rozana badlaav `300 -600 400 -300 400 -600` hain.

- Din 2: `d = 300`. `cur` 0 se shuru hota hai, to aage badhao: `cur = 300`. Behtar: best 300.
- Din 3: `d = -600`. Aage badhao: `cur = -300`. Behtar nahi.
- Din 4: `d = 400`. `cur = -300 < 0`, to naye sire se shuru: din 3 par khareedo, `cur = 400`. Behtar: best 400.
- Din 5: `d = -300`. Aage badhao: `cur = 100`.
- Din 6: `d = 400`. Aage badhao: `cur = 500`. Behtar: best 500.
- Din 7: `d = -600`. Aage badhao: `cur = -100`.

Hum 500 print karte hain, brute force jaisa hi. Din 4 ka naya start wahi pal hai jab Kadane khareed ke din ko din 3, saste din, par "le jaata" hai.

Example 2, `2100 1900 1900 1700 1500`, ke badlaav `-200 0 -200 -200` hain. `cur` -200 jaata hai, phir naya 0, phir -200, phir naya -200. Wo kabhi 0 se upar nahi jaata, to `best` 0 rehta hai, aur hum 0 print karte hain.

Yahi baat dekhne ka ek doosra tareeka hai, jo shayad tum pehle mil chuke ho: dino par chalo aur **ab tak ka sabse kam daam** rakho. Din `i` par bechna tab sabse accha hai jab tumne din `i` se pehle ke sabse kam daam par khareeda, to din `i` par bechne wala sabse accha trade `p[i] - low` kamaata hai. Ye number theek hamara `cur` hai: Kadane ka `cur` hamesha `p[i]` minus pehle ka sabse kam daam hota hai. Dono versions O(n) aur O(1) hain. Trade ko badlaavon ka block dekhna is chapter ki seekh hai: kai "2 din chuno" problems chhupe hue subarray problems hain, aur tab Kadane ka poora auzaar ka thaila (indexes, circular, kam se kam `k` lamba) kaam aata hai.

**Ye sahi kyun hai?** Har trade `a < b` badlaavon ka block `d[a + 1..b]` hai, aur badlaavon ka har non-empty block ek trade hai. Kadane non-empty block ka sabse bada jod dhoondhta hai, to `max(0, x)`, jahan `x` wo sabse bada jod hai, jawab hai, aur `best` ko 0 se shuru karna `max` kar deta hai. Jab `n = 1` ho tab koi badlaav nahi, loop nahi chalta, aur hum 0 print karte hain.

Ab lalchaane wale galat raaste.

Pehla **max minus min** hai: sabse ooncha aur sabse neecha daam dhoondho aur ghatao. Example 3 par ye `1600 - 500 = 1100` deta hai. **Lekin ye galat jawab deta hai!** 500 din 4 par aata hai, din 3 ke 1600 ke baad, to wo "trade" khareedne se pehle bechta hai. Asli best 800 hai. Seekh: jab statement "baad" kahe, to kram problem ka hissa hai, aur jo bhi idea kram bhoolta hai (sorting, sab par max aur min) wo shak ke ghere me hai.

Doosra **0 ki seema bhoolna** hai. Maan lo `best` ek bahut chhote number se shuru hota hai aur saare asli trades ka best leta hai. Example 2 par ye kismat wala hai: din 2 aur 3 ka daam same hai, to 1 trade theek 0 kamaata hai, aur ye 0 print karta hai. Par daam `2100 1900 1700` par har trade nuksaan karta hai, aur ye -200 print karta hai, sabse kam bura nuksaan. 1 din par koi trade hi nahi, to ye wahi print karta hai jisse `best` shuru hua tha, ek bahut bada negative number. Statement kehta hai: profit nahi to trade nahi, aur 0. Sirf "tie ke saath girta" test is galti ko nahi pakadta, isiliye hamare tests me strictly girte daam aur akela din bhi hain.

Teesra **bahut dheema** hai: jodi wala loop. Ye sahi hai, aur chhote tests par tumhe kabhi pata nahi chalega. `n = 2 · 10^5` par ye lagbhag 2 · 10^10 kadam karta hai.

> **Note:** `cricket-best-spell` se fark dekho. Wahan spell me kam se kam 1 over hona chahiye, to best pehli value se shuru hota hai. Yahan trade chhoda ja sakta hai, to best 0 se shuru hota hai. Wahi Kadane, alag shuruaati value, kyunki statements alag hain. Hamesha padho ki tumhare paas kaunsa version hai.

**C++: rozana badlaavon par Kadane.**

```cpp
long long best = 0;
long long cur = 0;
for (int i = 1; i < n; i++) {
    long long d = p[i] - p[i - 1];
    if (cur < 0) cur = d;   // start fresh: buy yesterday instead
    else cur += d;          // keep the same buy day
    if (cur > best) best = cur;
}
cout << best << "\n";
```

**Java: wahi `long` ke saath.**

```java
long best = 0;
long cur = 0;
for (int i = 1; i < n; i++) {
    long d = p[i] - p[i - 1];
    if (cur < 0) cur = d;   // start fresh: buy yesterday instead
    else cur += d;          // keep the same buy day
    if (cur > best) best = cur;
}
System.out.println(best);
```

Yahan array `p` 0-based hai, to kahani ka din `i + 1` `p[i]` hai. Loop `i = 1` se shuru hota hai kyunki pehle badlaav ko 2 din chahiye. `n = 1` par loop nahi chalta, aur `best` 0 rehta hai.

## Code likho

Agar upar ka safar saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `best` 0 se shuru hota hai?
- Kya loop doosre din se shuru hota hai, taaki `p[i - 1]` maujood ho?
- Kya naya start `cur = d` hai, `cur = 0` nahi? (`cur = 0` ke saath aaj ka badlaav 1 din ke liye kho jaata.)
- Kya tum hamesha sirf pehle ke daam ko baad ke daam se ghatate ho?
- `n = 1` par kya tum 0 print karte ho?

[[code-tabs]]

Saare 5 programs daam padhte hain, rozana badlaavon par Kadane chalaate hain, aur best print karte hain, jo 0 se shuru hota hai. C ye padhte-padhte karta hai, sirf pichhla daam rakhkar, to wo O(1) memory use karta hai. Yahan values 32 bits me aa jaati hain, par programs phir bhi 64-bit numbers use karte hain; iska koi kharcha nahi aur limits badhein to ye bachaata hai. Java ek chhote `BufferedReader` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme hote.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur din-dar-din running profit aur best dekhte hain.

[[visual:trade-dry-run]]

Running profit `cur` 300, -300 jaata hai, phir din 4 par naya start (din 3 par khareedkar) 400, 100, 500 aur -100 deta hai. Best 300, 400, 500 chadhta hai.

**Time complexity:** O(n). Dino par 1 pass, har din O(1) kaam. `n = 2 · 10^5` par ye lagbhag 2 · 10^5 kadam hain, jodi wale loop ke lagbhag 2 · 10^10 ke muqaable.

**Space complexity:** input ke alawa O(1), aur agar daam padhte-padhte process karo to kul O(1).

Dilchasp observations:

- **2 daamon ka fark badlaavon ka jod hai.** `p[b] - p[a]` telescope hokar `d[a + 1] + ... + d[b]` ban jaata hai. Isse "sabse acchi jodi" "sabse accha block" ban jaata hai.
- **Kadane ka naya start "kal khareedo" hai.** Ye theek tab hota hai jab kal har pehle ke din se sasta tha.
- **`cur` `p[i]` minus pehle ke sabse kam daam ke barabar hai.** Running minimum aur badlaavon par Kadane ek hi algorithm hain, 2 taraf se dekhe hue.
- **0 ki seema khaali block hai.** Trade na karna khaali vikalp hai, aur wo 0 kamaata hai.
- **Kram "max minus min" ko maar deta hai.** Jo bhi cheez bhoolti hai ki kaunsa din pehle aaya, wo shak ke ghere me hai.

Humne kaise test kiya:

- Brute force ne, har dino ki jodi aazmaakar, har chhota test check kiya.
- Jin tests me daam sirf girte hain, ya sab barabar hain, aur 1 din wale tests, gayab 0 ki seema pakadte hain.
- Jin tests me sabse neecha daam der se aur sabse ooncha jaldi aata hai, wo max minus min pakadte hain.
- Jin tests me sabse sasta din sabse accha khareed ka din nahi, wo check karte hain ki khareed ka din sahi hilta hai.
- `n = 2 · 10^5` wale lambe tests jodi wale loop ko time se bahar kar dete hain.
- 1 aur 10^9 ke paas ke daam sabse bada jawab, `10^9 - 1`, check karte hain.

Aam galtiyan:

- `max(p) - min(p)` print karna.
- Best ko 0 se neeche, ya pehli jodi se, shuru karna, to girta bazaar nuksaan print karta hai.
- `n = 1` bhoolna.
- Har jodi ko milaana, jo O(n^2) hai.
- Naye start par `cur = 0` set karna aur aaj ka badlaav jodna bhool jaana.

Is chapter ke related problems: `cricket-best-spell` (wahi Kadane, par block non-empty hona chahiye aur hum ye bhi print karte hain ki wo kahan hai), `worst-loss-stretch` (sabse chhote total ke liye Kadane), aur `positive-stretches-count` (sabse accha dhoondhne ki jagah blocks ginna).

Interview follow-ups:

- **Agar khareed aur bechne ke din bhi print karne hon to?** Har naye start par start track karo, jaise `cricket-best-spell` me. Khareed ka din block ke pehle badlaav se ek din pehle hai.
- **Agar jitni baar chaho trade kar sako, ek baar me 1 lot?** Tab har positive rozana badlaav le lo: jawab `max(0, d[i])` ka jod hai.
- **Agar har trade ki fees lage to?** Tab har positive badlaav faayde ka nahi, aur tumhe 2 states, "lot paas hai" aur "lot paas nahi", wali ek chhoti dynamic programming chahiye. Wo course me aage aati hai.
- **Agar zyada se zyada 2 trades kar sako jo overlap na karein?** Baayen se har din tak khatam hone wala sabse accha trade nikaalo, aur daayen se har din se shuru hone wala sabse accha trade, phir har split point aazmao. Ye `two-disjoint-best-stretches` ke kareeb hai.
- **Agar daam ek-ek karke live feed me aayein to?** Algorithm pehle se waise hi kaam karta hai: wo sirf `cur` aur `best` rakhta hai.

**Revision card:** `d = p[i] - p[i - 1]`; agar `cur < 0` to `cur = d`, warna `cur += d`; `best = max(best, cur)` jahan shuru me `best = 0`; ye `p[i]` minus pehle ke sabse kam daam jaisa hi hai; O(n), O(1).

**Khareed-phir-bikri ka profit rozana badlaavon ka block hai, to sabse accha trade badlaavon par Kadane hai, 0 ki seema ke saath kyunki Rafiq bhai ko bazaar se bahar rehne ki chhoot hai.**
