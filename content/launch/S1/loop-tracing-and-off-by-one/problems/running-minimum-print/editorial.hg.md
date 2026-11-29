## Samasya

**`n` (1 se 50000) padho aur phir `n` scores, har ek −10^9 se 10^9 tak. Har score ke baad ab tak padhe scores me sabse chhota chhapo, har line me ek number.**

```text
Input:  5
        6 9 2 5 -3
Output: 6
        6
        2
        2
        -3
```

Ye sawaal lesson ke ek vaakya par bana hai, loop invariant: "`i` scores ke baad `low` un `i` scores me sabse chhota hai". Agar ye vaakya har round ke baad sach hai, to har chhapi line sahi hai. Yahan ke dono classic bugs, galat shuruaati value aur kadamon ka galat kram, wo rows hain jahan ye vaakya jhooth ho jaata hai.

## Samasya samjho

**Input.** `n`, phir agli line par `n` scores. Starter ne `n` padh liya hai; tumhara loop scores ek-ek karke padhta hai.

- Kya scores negative ho sakte hain? **Haan.** Negative marking team ko 0 se neeche le ja sakti hai.
- Kya har score positive ho sakta hai? **Haan,** jaise `8 5 12`. Tab sabse kam kabhi 0 nahi hota.
- Kya `n` 1 ho sakta hai? **Haan.** Tab output wahi 1 score hai.
- Kya koi score ab tak ke sabse kam ke barabar ho sakta hai? **Haan.** Tab sabse kam wahi rehta hai, aur wahi number phir chhapta hai.

**Output.** `n` lines. Line `i` me pehle `i` scores me sabse chhota hai, isliye lines kabhi upar nahi jaati.

**Process.** Har score ke liye: use padho, agar naya score chhota hai to sabse kam ko update karo, phir sabse kam chhapo.

> **Note:** Invariant shuruaat batata hai. Koi score padhne se pehle "sabse chhota" hota hi nahi. Isliye pehla score bilkul jaisa hai waisa lena hai. Koi bhi fixed shuruaat, jaise 0 ya 1000000, ek andaaza hai jise koi na koi test tod dega.

## Hal tak pahuncho

Chalo kuch matches me Aarav ka scoreboard dekhte hain.

**Udaharan 1:** `6 9 2 5 -3` → `6 6 2 2 -3`

Kyun ye example? Ye pehla sample hai. Sabse kam 3 baar badalta hai (6, 2, −3) aur do baar wahi rehta hai. Ye dono tarah ke round dikhata hai.

**Udaharan 2:** `8 5 12` → `8 5 5`

Kyun ye example? Har score 0 se upar hai. Jo program `low` ko 0 se shuru karta hai use kabhi chhota score nahi milta, isliye wo `0 0 0` chhapta hai. Trace bug ko row 1 me dikhata hai.

**Udaharan 3:** `30 20 10` → `30 20 10`

Kyun ye example? Sabse kam har round badalta hai. Jo program update se pehle chhapta hai wo hamesha ek round late hai: wo `30 30 20` chhapta hai. Pehli line sahi dikhti hai, jo bug ko chhupa deti hai.

**Udaharan 4:** `2000000 3000000 1500000 2500000` → `2000000 2000000 1500000 1500000`

Kyun ye example? Ye 1000000 jaisi "kaafi badi" shuruaat ko todta hai. Har score usse upar hai, isliye wo program har line par 1000000 chhapta hai, aisa score jo team ka kabhi tha hi nahi.

**Observations.**

- Chhape numbers kabhi upar nahi jaate: minimum sirf wahi reh sakta hai ya neeche ja sakta hai.
- Sirf 1 variable chahiye. Naye score ki tulna `low` se hoti hai, saare purane scores se nahi.
- Pehla round khaas hai: wo `low` set karta hai. Baad ka har round sirf tulna karta hai.
- Loop ke andar kram maayne rakhta hai: padho, update karo, chhapo.

### Brute force

Ek seedha tareeka har score rakh leta hai aur har ek ke baad ab tak ke saare scores me sabse chhota shuru se dhoondhta hai:

```text
READ n
FOR i FROM 1 TO n:
    READ score i and keep it
    smallest ← score 1
    FOR j FROM 2 TO i:
        IF score j < smallest: smallest ← score j
    PRINT smallest
```

Isme loop ke andar loop aur saare scores rakhne ka tareeka chahiye, jo aage ke chapters me aate hain. Ye dheema bhi hai: `n` = 50000 ke liye ye lagbhag 1.25 × 10^9 tulnaayein karta hai, bahut zyada. Par chhote tests ke liye ye accha check hai, kyunki ye kisi invariant par tika nahi hai.

### Optimal

Ek variable ko jawab round se round tak le jaane do:

```text
READ n
FOR i FROM 1 TO n:
    READ x
    IF i = 1 OR x < low:
        low ← x
    PRINT low
```

Kaam lagbhag `n²/2` se ghat kar `n` kadam ho jaata hai. Trick invariant hai: agar `low` pehle `i − 1` scores me sabse chhota hai, to pehle `i` scores me sabse chhota ya to `low` hai ya naya `x`. Ek tulna kaafi hai.

**Ek galat mod: 0 se shuru karna.** Counter ko 0 se shuru karna natural lagta hai, aur bahut se beginners minimum ke liye bhi yahi karte hain. Par 0 scores me se ek nahi hai. `8 5 12` ke liye check `8 < 0` false hai, isliye `low` 0 hi rehta hai aur program `0 0 0` chhapta hai. Round 1 ke turant baad invariant jhooth hai.

**Ek aur galat mod: pehle chhapna.** Kuch log print ko loop ke upar likhte hain, phir update. Tab line `i` pehle `i − 1` scores me sabse chhota dikhati hai. `6 9 2 5 -3` ke liye output `6 6 6 2 2` hai. −3 kabhi chhapta hi nahi.

> **Note:** "Ab tak ka best" loop ke acche test me saari values positive, saari values negative, aur har round neeche jaati values hoti hain. Ye 3 cases shuruaat wala bug aur kram wala bug pakad lete hain.

## Code likho

Submit se pehle ye check karo:

- Kya pehla score `low` ko seedha set karta hai (`i == 1`)?
- Kya tulna `x < low` hai, taaki barabar score kuch na badle?
- Kya kram padho, update karo, chhapo hai?
- Kya har jawab apni alag line par hai, kul `n` lines?
- Java me kya lines ek `StringBuilder` me ikatthi hoti hain, taaki 50000 lines tez chhapein?

[[code-tabs]]

Saari values `int` me fit hoti hain, kyunki minimum hamesha scores me se ek hota hai. Koi jod ya guna nahi banta, isliye yahan 64-bit types ki zaroorat nahi.

## Jaancho aur seekho

Chalo code ko pehle sample, `6 9 2 5 -3`, par dry-run karte hain.

[[visual:running-min-dry-run]]

| i | x | x < low? | baad me low | chhapa | invariant |
|---|---|---|---|---|---|
| 1 | 6 | pehla score | 6 | 6 | {6} me sabse chhota |
| 2 | 9 | nahi | 6 | 6 | {6, 9} me sabse chhota |
| 3 | 2 | haan | 2 | 2 | {6, 9, 2} me sabse chhota |
| 4 | 5 | nahi | 2 | 2 | pehle 4 me sabse chhota |
| 5 | -3 | haan | -3 | -3 | saare 5 me sabse chhota |

Invariant har row me sach hai, isliye har chhapi line sahi hai.

**Time complexity (samay) kya hai?** O(n): har score ke liye ek read, ek tulna aur ek print.

**Space complexity kya hai?** Variables ke liye O(1). Scores store nahi hote.

**Dilchasp observations.**

- Aakhri line saare `n` scores me sabse chhota hai. Running version wo jawab aur raaste ka har kadam dono deta hai.
- Yahi pattern ab tak ke sabse bade ke liye chalta hai: `<` ko `>` kar do.
- Agar gino ki `low` kitni baar badla, to naye record lows ki ginti milti hai. Ye ek aam follow-up sawaal hai.

**Aam galtiyan.**

- `low` ko 0 se, ya 1000000 jaise kisi fixed "bade" number se shuru karna.
- Update se pehle `low` chhapna.
- Har score ke baad ki jagah, loop ke baad sirf ek baar chhapna.
- `<=` use karke sochna ki jawab badlega; nahi badalta, par `<` idea ko zyada saaf kehta hai.
- Jab output har line me ek maange, tab saare jawab ek line par chhapna.

> **Note:** Agar "ab tak" wale loop par shak ho, to invariant ko uske upar comment me likho aur apne trace ki har row ke baad use check karo. Pehli row jahan wo jhooth ho, wahi tumhara bug hai.

**Related problems.** `loop-last-value` loop ke andar ki aakhri value maangta hai, uske baad wali nahi. `inclusive-day-span` dono sire shamil karke ek range ginta hai, fence-post niyam.

**Interview follow-up.** Har line par ye bhi kaise chhapoge ki maujooda sabse kam pehli baar kis round me aaya? Ek doosra variable `where` rakho, aur use sirf tab badlo jab `low` badle. `6 9 2 5 2` trace karke check karo ki barabar score use nahi hilata.

**"Ab tak ka best" loop ke liye pehli value jaisi hai waisi lo, har nayi value ki tulna best se karo, chhapne se pehle update karo, aur har row ke baad invariant check karo.**
