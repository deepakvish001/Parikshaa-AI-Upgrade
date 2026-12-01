## Samasya

**Yashwant `n` toll entries padhta hai (1 ≤ n ≤ 10^5, har ek −10^9 se 10^9 tak). Negative entry ek refund hai, aur wo use `continue` se chhod deta hai. Baaki entries ka sum (64 bits me) aur unki ginti chhapo. 0 ek free pass hai: ye kuch nahi jodta, par gina jaata hai.**

```text
Input:  6
        450 -120 0 900 -30 450
Output: 1800 4
```

Ye problem `continue` ke baare me hai, jo `break` ka saathi hai. `break` poora loop khatam karta hai. `continue` sirf abhi wala round khatam karke agli entry par chala jaata hai. Yahan har entry dekhni hai, isliye `break` galat aujaar hai.

## Samasya samjho

**Input.** Starter ne `n` padh liya hai, yaani entries ki ginti. Phir ek line par `n` poore numbers aate hain. Unhe ek ek karke padhna aapka kaam hai.

- Kya koi entry 0 ho sakti hai? **Haan.** Ambulance ya school bus ka free pass. Ye negative nahi hai, to gina jaata hai, aur sum me 0 jodta hai.
- Kya har entry negative ho sakti hai? **Haan.** Tab kuch nahi judta, aur jawab `0 0` hai.
- Kya negative sabse pehle aa sakta hai? **Haan.** Loop ko phir bhi chalte rehna hai aur baaki dekhni hain.
- Kya sum bada ho sakta hai? 10^9 wali 10^5 entries ka sum 10^14 hai. Ye 32-bit `int` me nahi aata, jiski sabse badi value lagbhag 2.1 × 10^9 hai.

**Output.** Ek line me 2 numbers: jo entries negative nahi hain unka sum, phir aisi entries ki ginti.

> **Note:** "Negative nahi" ka matlab `x >= 0` hai. Chhodne ka test `x < 0` hai. `x <= 0` likhne se free passes bhi phenk diye jaate hain, aur ginti kam aati hai.

## Hal tak pahuncho

Hum entries par ek baar chalte hain. Har entry `x` ke do case hain. Agar `x < 0`, to ye refund hai: kuch mat karo aur agli entry par jao. Warna `x` ko `total` me jodo aur `count` me 1 jodo.

`continue` se hum bura case pehle likh sakte hain aur achha case seedha chhod sakte hain. Test `if x < 0: continue` ko **guard** kehte hain: ye body ke baaki hisse ko un entries se bachata hai jo hume nahi chahiye.

**Udaharan 1:** `450 -120 0 900 -30 450` → `1800 4`

Kyun ye example? Ye pehla sample hai, aur isme teeno tarah ki entries hain. 2 negative entries, -120 aur -30, chhod di jaati hain. Baaki 4 judti hain: 450 + 0 + 900 + 450 = 1800. 0 kuch nahi jodta par gina jaata hai, to ginti 4 hai, 3 nahi.

**Udaharan 2:** `-500 -200 -800` → `0 0`

Kyun ye example? Ye doosra sample hai. Har entry chhoot jaati hai, to guard ke baad wali body kabhi nahi chalti. `total` aur `count` apni pehli values par rehte hain, aur hum `0 0` chhapte hain. Output kabhi khaali nahi hota.

**Udaharan 3:** `-7 1 2 3 4` → `10 4`

Kyun ye example? Refund sabse pehle aata hai. `continue` ke saath loop aage badhta hai aur 1 + 2 + 3 + 4 = 10 jodta hai. Uski jagah `break` hota, to loop turant ruk jaata aur `0 0` chhapta. Yahi test `break` aur `continue` ka farq pakadta hai.

**Udaharan 4:** `1000000000 1000000000 1000000000` → `3000000000 3`

Kyun ye example? Sum 3 × 10^9 hai, jo `int` ki limit ke paar hai. `int` total ghoom kar negative ban jaata hai. `long long` total (Java me `long`) ise sambhal leta hai.

| Entries | Chhodi | Jodi | Output |
|---|---|---|---|
| 450 -120 0 900 -30 450 | 2 | 4 | 1800 4 |
| -500 -200 -800 | 3 | 0 | 0 0 |
| -7 1 2 3 4 | 1 | 4 | 10 4 |
| 1000000000 1000000000 1000000000 | 0 | 3 | 3000000000 3 |

**Observations.**

- Har entry padhi jaati hai, chhodi hui bhi. `continue` read ke baad aata hai, to agla round agla number padhta hai.
- Chhodi hui entries ki ginti `n - count` hai. Iske liye teesra variable nahi chahiye.
- Sirf `total` ko 64 bits chahiye. `count` zyada se zyada 10^5 hai, aur har akeli entry `int` me aa jaati hai.

### Brute force

Saari entries ek list me rakho, jo negative nahi hain unhe rakho, aur language se unka jod karwa lo.

```text
READ n
READ the n entries into a list
kept ← the entries x with x ≥ 0
PRINT sum(kept), length(kept)
```

Python me ye chhota hai aur bharosemand hai, isliye achha check hai. Ye list use karta hai, jo humne C++ ya Java me abhi nahi dekhi, aur ye saare `n` numbers memory me rakhta hai jabki hume sirf do chahiye.

### Optimal

```text
READ n
total ← 0
count ← 0
REPEAT n TIMES:
    READ x
    IF x < 0 THEN CONTINUE
    total ← total + x
    count ← count + 1
PRINT total, count
```

Ek pass, do variables. `for` loop me `continue` ke baad bhi update `i++` chalta hai, isliye loop hamesha aage badhta hai.

**Ek galat mod: `continue` ki jagah `break`.** Code me dono ek jaise dikhte hain, aur dono `if` ke andar baithte hain. Par `break` loop khatam kar deta hai. Pehle sample par ye -120 par ruk kar `450 1` chhapta hai. Pehle refund ke baad ki har entry kho jaati hai.

**Ek aur galat mod: `while` loop me update se pehle `continue`.** Agar loop `while i < n` ki tarah likha hai aur `i = i + 1` body ke end me hai, to `continue` uske upar se kood jaata hai. Tab `i` kabhi nahi badalta, wahi negative entry baar baar padhi jaati hai, aur loop kabhi khatam nahi hota. Update ko `continue` se pehle rakho, ya `for` loop lo.

> **Note:** `for` loop me `continue` update (`i++`) par aur phir test par jaata hai. `while` loop me `continue` seedha test par jaata hai. Sirf yahi jagah hai jahan dono loops alag bartaav karte hain.

## Code likho

Submit karne se pehle ye check karo:

- Kya `total` ek `long long` (C, C++) ya `long` (Java) hai?
- Kya har entry loop ke andar, guard se pehle padhi jaati hai?
- Kya guard `x < 0` hai, taaki 0 gina jaaye?
- Kya ye `continue` hai, `break` nahi?
- Agar `while` loop use kiya, to kya update `continue` se pehle aata hai?
- Kya pehla sample `1800 4` chhapta hai, aur sab-negative input `0 0`?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:skip-negative-dry-run]]

| x | x < 0? | Kya hota hai | total | count |
|---|---|---|---|---|
| 450 | nahi | jodo | 450 | 1 |
| -120 | haan | `continue` | 450 | 1 |
| 0 | nahi | jodo | 450 | 2 |
| 900 | nahi | jodo | 1350 | 3 |
| -30 | haan | `continue` | 1350 | 3 |
| 450 | nahi | jodo | 1800 | 4 |

6 rounds ke baad loop khatam hota hai, aur `1800 4` chhapta hai.

**Time complexity (samay) kya hai?** O(n): har entry ek baar padhi aur dekhi jaati hai. 10^5 entries ke saath ye bahut tez hai.

**Space complexity kya hai?** Optimal code ke liye O(1): `n`, `x`, `total` aur `count`. Brute force ek list rakhta hai, to wo O(n) hai.

> **Note:** Python me bhi `continue` hai, aur wo isi tarah kaam karta hai. Python ke numbers kabhi overflow nahi hote, isliye `int` wala jaal sirf C, C++ aur Java me dikhta hai.

**Aam galtiyan.**

- `continue` ki jagah `break`, to loop pehle refund par ruk jaata hai.
- Guard me `x <= 0`, to free passes gine nahi jaate.
- `int` total, jo lagbhag 2.1 × 10^9 ke paar ghoom jaata hai.
- `while` loop jiska update `continue` ke baad hai, jo kabhi khatam nahi hota.
- Entry ko guard ke baad padhna, to guard purani value test karta hai.

**Related problems.** `smallest-divisor-break` `break` use karta hai: wahan ek hit kaafi hai, aur loop ruk jaana chahiye. `menu-until-exit` `do-while` loop se 0 aane tak values padhta hai, aur galat values chhod deta hai.

**Interview follow-up.** Agar refund apne theek pehle wali gaadi ka toll bhi cancel kare to? Tab sirf guard wala ek pass kaafi nahi: aakhri judi entry yaad rakh kar use wapas nikaalna padega. Code likhne se pehle `450 -120 900` par haath se try karo.

**Har entry padho, negative ko `continue` se chhodo (kabhi `break` nahi), aur baaki ko 64-bit total me jodte hue gino, zeros bhi.**
