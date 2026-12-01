## Samasya

**Bhagyashree ke paas `n` step counts hain, har din ka ek (1 ≤ n ≤ 10^5). Pehla din `i ≥ 2` chhapo jiska step count din `i − 1` ke step count ke barabar ho, ya `NONE` agar aisa koi din nahi hai. Jaise hi mile, padhna band karo.**

```text
Input:  6
        4210 3987 5120 5120 4876 4876
Output: 4
```

Ye `break` wali ek search hai, lesson wali searches jaisi. Naya hissa ye hai ki compare kisse karna hai. "Pehla negative" wali search me har value akele check hoti hai. Yahan har value ko uske theek pichhle value se check karna hai, isliye loop ko aage badhte hue ek purani value yaad rakhni padti hai.

## Samasya samjho

**Input.** Starter ne `n` padh liya hai. `n` step counts aap khud ek-ek karke padhoge.

- Kya `n` 1 ho sakta hai? **Haan.** Tab din 1 se pehle koi din nahi hai, to jawab `NONE` hai.
- Kya ek hi number aise dinon par aa sakta hai jo paas-paas nahi hain? **Haan**, aur wo ginti me **nahi** aata. `1200 1350 1200` me 1200 din 1 aur 3 par hain, beech me din 2 hai.
- Kya kai din match kar sakte hain? **Haan.** Hume sirf pehla chahiye.
- Kya step count 0 ho sakta hai? **Haan.** 0 ek asli value hai, aur `0 0` ek match hai.

**Output.** Ek line: 2 se `n` tak ka ek din number, ya shabd `NONE`.

> **Note:** Din 1 se gine jaate hain. Agar aapka loop 0 se ginta hai, to chhapa hua din 1 chhota hoga. Loop likhne se pehle ginti tay karo, aur pehle sample par check karo.

## Hal tak pahuncho

Din `i` ko din `i − 1` se compare karne ke liye, din `i` padhte waqt hume din `i − 1` ka number chahiye. Isse purana koi number nahi chahiye. To ek variable kaafi hai: `prev`, pichhle din ka number. Loop se pehle din 1 ko `prev` me padho. Har round me naya number `x` padho, compare karo, aur phir `x` ko naya `prev` bana do.

**Udaharan 1:** `4210 3987 5120 5120 4876 4876` → `4`

Kyun ye example? Ye pehla sample hai, aur isme 2 matches hain: din 4 aur 6. Loop pehle din 4 dhoondhta hai aur break karta hai. `break` ke bina loop aage chalta aur jawab ko 6 se overwrite kar deta.

**Udaharan 2:** `1200 1350 1200 1350 1200` → `NONE`

Kyun ye example? Ye doosra sample hai. Value 1200 3 baar aati hai, par kabhi lagataar 2 dinon par nahi. Jo program pichhle din ki jagah din 1 se compare kare, use din 3 par "match" milta hai aur wo 3 chhapta hai.

**Udaharan 3:** `7 7 7 7` → `2`

Kyun ye example? Har din match karta hai. Pehla match din 2 hai, sabse chhota mumkin jawab. Ye ye bhi dikhata hai ki loop apne sabse pehle round me hi ruk sakta hai.

**Udaharan 4:** `500`, `n = 1` ke saath → `NONE`

Kyun ye example? Din 2 se `n` tak wala loop bilkul nahi chalta, kyunki 2 > 1. Jawab "nahi mila" hi rehta hai, aur hum `NONE` chhapte hain.

| Step counts | Compare hue din | Pehla match | Output |
|---|---|---|---|
| 4210 3987 5120 5120 4876 4876 | 2, 3, 4 | din 4 | 4 |
| 1200 1350 1200 1350 1200 | 2, 3, 4, 5 | koi nahi | NONE |
| 7 7 7 7 | 2 | din 2 | 2 |
| 500 | koi nahi | koi nahi | NONE |

**Observations.**

- Hume kabhi ek saath 2 se zyada numbers nahi chahiye: purana `prev` me aur naya `x` me.
- Fail hue compare ke baad `prev = x` usi round me hona chahiye, warna agla compare purani value use karega.
- Break ke baad baaki input kabhi padha nahi jaata. Ye theek hai: judge sirf wahi padhta hai jo hum chhapte hain.

### Brute force

Saare `n` numbers store karo. Phir din 2 se `n` tak har din ko uske pichhle din se check karo, har match wala din likh lo, aur sabse chhota chhapo.

```text
READ n and all n numbers into a[1..n]
matches ← empty
FOR day FROM 2 TO n:
    IF a[day] = a[day - 1] THEN add day to matches
IF matches is empty THEN PRINT "NONE" ELSE PRINT smallest of matches
```

Ye achha check hai kyunki ye `prev` ya `break` use nahi karta, to isme wo bugs ho hi nahi sakte. Par ye saare numbers ek list me rakhta hai, jo aap arrays chapter me theek se miloge, aur ye hamesha har din dekhta hai, tab bhi jab jawab din 2 ho.

### Optimal

```text
READ n
READ prev                  (day 1)
ans ← -1                   ("not found yet")
FOR i FROM 2 TO n:
    READ x
    IF x = prev THEN
        ans ← i
        BREAK
    prev ← x
IF ans = -1 THEN PRINT "NONE" ELSE PRINT ans
```

`ans = -1` ek flag ki tarah kaam karta hai. Ye "nahi mila" se shuru hota hai, pehle match par badalta hai, aur hum ise sirf loop ke baad dekhte hain. Kyunki din numbers 2 ya zyada hain, -1 kabhi asli jawab nahi ho sakta.

**Ek galat mod: din 1 se compare karna.** Din 1 ko ek variable `first` me padhna aur phir `if (x == first)` likhna aasaan hai. Wo pehla aisa din dhoondhta hai jo din 1 ke barabar ho, jo ek alag sawaal hai. `15 40 15 22 22 15` me wo din 3 par rukta hai, par sahi jawab din 5 hai.

**Ek aur galat mod: compare se pehle `prev = x`.** Agar aap `prev = x;` likho aur phir `if (x == prev)`, to test hamesha sach hai, aur har input par 2 chhapta hai. Kram ye hai: pehle compare, phir `prev` aage badhao.

> **Note:** `break` ke saath, jis round me match milta hai usme line `prev = x` chhoot jaati hai. Ye theek hai, kyunki hum loop chhod dete hain aur `prev` dobara kabhi use nahi karte.

## Code likho

Submit karne se pehle ye check karo:

- Kya din 1 loop se pehle `prev` me padha gaya hai?
- Kya loop din 2 se `n` tak chalta hai, aur din number `i` 1 se ginta hai?
- Kya compare `x == prev` hai, `x == first` nahi?
- Kya `prev = x` compare ke baad hai?
- Kya `ans` save karne ke turant baad `break` hai?
- Kya `n = 1` par `NONE` chhapta hai, aur `7 7 7 7` par 2?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:stuck-counter-dry-run]]

| i | x | pehle prev | x == prev? | Kya hota hai |
|---|---|---|---|---|
| 2 | 3987 | 4210 | nahi | prev banta hai 3987 |
| 3 | 5120 | 3987 | nahi | prev banta hai 5120 |
| 4 | 5120 | 5120 | haan | ans = 4, break |

Din 5 aur 6 kabhi padhe nahi jaate. Program 4 chhapta hai.

**Time complexity (samay) kya hai?** Sabse bure case me O(n), jab koi match nahi ya match aakhri din par ho: hum har number ek baar padhte hain. Jab match jaldi ho, `break` ise bahut tez bana deta hai.

**Space complexity kya hai?** O(1): bas `n`, `prev`, `x`, `i` aur `ans`. Hum poori list kabhi store nahi karte.

**Dilchasp observations.**

- "Pichhli value yaad rakho" wala pattern baar-baar aata hai: badhte din ginna, sabse lamba run dhoondhna, signal me badlaav pakadna. Yahan ye `break` se milta hai.
- Agar saare step counts alag-alag numbers hote, to jawab hamesha `NONE` hota. Search tabhi kuch paati hai jab value turant dohraayi jaaye.

**Aam galtiyan.**

- Pichhle din ki jagah din 1 se compare karna.
- 0-based position chhapna, jo 1 chhoti hoti hai.
- `break` bhool jaana, jo pehla nahi, aakhri match chhapta hai.
- `prev = x` ko compare se upar rakhna, jo har test ko sach bana deta hai.
- Loop din 1 se shuru karna, jo din 1 ko khud se ya kachre se compare karta hai.

> **Note:** Is problem ke achhe test me 2 ya zyada matches hon, aur ek aisi value ho jo aise dinon par wapas aaye jo paas-paas nahi hain. Dono samples milkar ye cover karte hain.

**Related problems.** `digit-sum-multiple-of-ten` ek aur search hai jo pehle hit par rukti hai, jahan har try ek poora digit loop hai. `next-prime-after` ek mushkil search hai: wahan har try khud ek loop hai, flag aur `break` ke saath.

**Interview follow-up.** Agar counter lambe samay tak atka reh sakta, aur aapko lagataar barabar dinon ka sabse lamba hissa chhapna hota? Tab `break` kaafi nahi hai: aapko har din dekhna hoga, abhi wale hisse ki lambai rakhni hogi, aur ab tak ki sabse achhi lambai bhi.

**Pichhle din ko `prev` me rakho, har naye number ko `prev` se compare karo, aur pehle match par `break` karo; wo din 1 se ginke chhapo, ya `NONE`.**
