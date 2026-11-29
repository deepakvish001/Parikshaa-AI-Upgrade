## Samasya

**Ek line par 2 closed stretches, `[a, b]` aur `[c, d]`, har number -10^9 se 10^9 tak. Agar dono me kam se kam ek point common hai to `YES` chhapo, warna `NO`.**

```text
Input:  10 40
        30 70
Output: YES
```

Ye bahut saare cases wali problem lagti hai. B, A se pehle shuru ho sakta hai, A ke andar ya A ke baad. B, A se pehle khatam bhi ho sakta hai, A ke andar ya A ke baad. In sabko list karo to checks ki ek lambi aur kamzor chain banti hai. Yahan trick hai sawaal ko ulatna. Ye mat poochho "ye kab milte hain?". Ye poochho "ye pakka kab **nahi** milte?". Uska jawab chhota hai, aur `!` ke saath De Morgan ka law use waapas ek saaf `&&` bana deta hai.

## Samasya samjho

**Input.** 2 lines. Line 1 Gang A ka stretch `a b` hai, aur line 2 Gang B ka stretch `c d`. Starter ne 4 numbers pehle se `int` variables me padh liye hain.

- Kya `a` hamesha chhota end hai? **Haan.** Statement `a ≤ b` aur `c ≤ d` ka vaada karta hai, isliye kabhi swap nahi karna.
- Kya stretch ek hi point ho sakta hai? **Haan**, jab `a` aur `b` barabar hon. Tab Gang A bas ek point check karti hai.
- Kya ends count hote hain? **Haan.** Dono ends shaamil hain, isliye jo stretches sirf chhoote hain, jaise `[1, 5]` aur `[5, 9]`, wo point 5 share karte hain.
- Kya numbers bade ho sakte hain? Size me 10^9 tak, par hum unhe sirf compare karte hain. Kuch joda nahi jaata, isliye `int` kaafi hai.

**Output.** Ek shabd: `YES` ya `NO`, capital letters me.

**Process.** Decide karo ki koi point dono stretches me hai ya nahi.

> **Note:** "Closed" ka matlab hai ki ends stretch ka hissa hain. Yahi ek shabd decide karta hai ki tum `<=` likhoge ya `<`. Jab statement kahe "dono ends shaamil", to tumhare rule ke har comparison me `=` rehna chahiye.

## Hal tak pahuncho

Chalo kuch stretches haath se rakhte hain. Har ek ke liye kaagaz par ek chhoti number line banao.

**Udaharan 1:** `10 40` aur `30 70` → `YES`

Kyun ye example? Ye pehla sample hai. Stretches 30 se 40 tak overlap karte hain. Ye wo aasaan tasveer hai jo sabse pehle sabke dimaag me aati hai.

**Udaharan 2:** `10 20` aur `25 50` → `NO`

Kyun ye example? Ye doosra sample hai. A 20 par khatam hota hai, aur B 25 par jaakar shuru hota hai. Dono ke beech gap hai, isliye koi point common nahi.

**Udaharan 3:** `3 5` aur `1 10` → `YES`

Kyun ye example? B poore A ko nigal leta hai. B, A se pehle shuru hota hai aur A ke baad khatam, isliye B ka koi bhi end A ke andar nahi. Jo code sirf poochhta hai "kya B, A ke andar shuru hota hai?", wo yahan `NO` kehta hai, jo galat hai.

**Udaharan 4:** `1 5` aur `5 9` → `YES`

Kyun ye example? Stretches sirf 5 par chhoote hain. Dono ends shaamil hain, isliye 5 dono gangs check karti hain. Jo code `<=` ki jagah `<` use karta hai, wo ye point chhod deta hai.

**Observations.**

- Ye pakka sirf 2 tarah se nahi milte: A, B ke shuru hone se pehle khatam ho jaaye (`b < c`), ya B, A ke shuru hone se pehle khatam ho jaaye (`d < a`).
- To "koi common point nahi" ka matlab hai `b < c || d < a`.
- Ise `!` aur De Morgan ke law se ulto: `!(b < c || d < a)` banta hai `!(b < c) && !(d < a)`, yaani `c <= b && a <= d`.
- Har hissa shabdon me accha padhta hai. A ko B ke khatam hone tak shuru ho jaana chahiye. B ko A ke khatam hone tak shuru ho jaana chahiye.

### Brute force

Starts ko ek ek karke dekho. Agar 2 stretches ek point share karte hain, to 2 starts me se jo baad wala hai wo dono ke andar hota hai. Isliye itna poochhna kaafi hai ki `c` A ke andar hai, ya `a` B ke andar:

```text
READ a, b, c, d
IF (a <= c AND c <= b) OR (c <= a AND a <= d):
    PRINT "YES"
ELSE:
    PRINT "NO"
```

Ye kaam karta hai, aur accha checker hai. Par isme 4 comparisons aur 2 tarah ke operators hain, aur brackets bhi zaroori hain. Iska ek aadha hissa chhod dena aasaan hai, aur neeche wala pehla galat mod bilkul yahi hai.

### Optimal

```text
READ a, b, c, d
left_ok  ← a <= d
right_ok ← c <= b
IF left_ok AND right_ok:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

Har hisse ko `left_ok` jaisa naam dena zaroori nahi, par isse rule padhna aasaan hota hai, aur debug karte waqt use chhapna bhi aasaan.

**Ek galat mod: sirf ye poochhna ki B, A ke andar shuru hota hai.** Test `a <= c && c <= b` natural lagta hai, aur dono samples isse pass ho jaate hain. Par `3 5` aur `1 10` ke liye ye `NO` chhapta hai, kyunki B 1 par shuru hota hai, A se pehle. Jab ek stretch doosre ko contain karta hai, to bahar wale ka start andar wale stretch me nahi hota, isliye ek-tarfa check use chhod deta hai.

**Ek aur galat mod: `<=` ki jagah `<`.** Rule `a < d && c < b` tab sahi hai jab ends count na hon, par yahan wo count hote hain. `1 5` aur `5 9` ke liye ye `5 < 5` poochhta hai, false milta hai, aur `NO` chhapta hai.

**Teesra galat mod: `&&` ki jagah `||`.** Rule `a <= d || c <= b` lagbhag har input par true hota hai. `1 2` aur `5 6` ke liye `a <= d` hai 1 ≤ 6, jo true hai, isliye ye `YES` chhapta hai jabki beech me bada gap hai.

> **Note:** Jab rule ke "haan" wale side ki bahut shakalein hon, to pehle "nahi" wala side likho. Yahan "nahi" ki sirf 2 shakalein hain, aur De Morgan ka law `!(X || Y)` ko tumhare liye `!X && !Y` bana deta hai.

## Code likho

Submit se pehle ye check karo:

- Kya dono comparisons `<=` use karte hain, kyunki ends shaamil hain?
- Kya ye `a <= d` aur `c <= b` hai, har start **doosre** stretch ke end ke saath?
- Kya 2 hisse `&&` se jude hain, `||` se nahi?
- Kya tum `YES` aur `NO` capital letters me chhapte ho?
- Kya har raaste par bilkul ek print hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `10 40` aur `30 70`, par dry-run karte hain.

[[visual:overlap-dry-run]]

| Step | a | b | c | d | left_ok | right_ok | ans |
|---|---|---|---|---|---|---|---|
| read | 10 | 40 | 30 | 70 | – | – | – |
| left | 10 | 40 | 30 | 70 | true | – | – |
| right | 10 | 40 | 30 | 70 | true | true | – |
| decide | 10 | 40 | 30 | 70 | true | true | YES |

Phir `YES` chhapta hai. Doosre sample me `right_ok` poochhta hai 25 ≤ 20, jo false hai, aur ek false hissa poore `&&` ko false bana deta hai.

**Time complexity (samay) kya hai?** O(1): bilkul 2 comparisons, input kuch bhi ho. Brute force bhi O(1) hai, 4 comparisons ke saath.

**Space complexity kya hai?** O(1): 4 numbers aur 2 chhote `bool` boxes.

**Dilchasp observations.**

- Rule ko farak nahi padta ki line par kaunsi gang pehle hai. A aur B ko swap karo, aur 2 hisse bas apni jagah badal lete hain.
- Common hissa, jab hota hai, bade start se chhote end tak chalta hai. Ye idea tumhe `max` aur `min` ke saath phir milega.
- Yahi test shaadi hall ki 2 bookings, ek platform par 2 trains, ya ek teacher ki 2 exam duties ke liye bhi chalta hai.

**Aam galtiyan.**

- Sirf ek start check karna, jisse "ek doosre ke andar" wala case chhoot jaata hai.
- Ends shaamil hon tab bhi `<` use karna.
- Jahan dono conditions chahiye wahan `||` likhna.
- Galat jodi compare karna, jaise `a <= c && b <= d`, jo stretches ka sirf ek order describe karta hai.

> **Note:** 2 stretches ke liye hamesha 4 shakalein test karo: overlap, alag, ek doosre ke andar, aur ek point par chhoona. Samples sirf pehli 2 cover karte hain.

**Related problems.** `safe-divide-check` bhi 2 conditions ko `&&` se jodta hai, guard pehle rakh kar. `point-in-rectangle` ek point ko ek saath 2 ranges se check karta hai, har direction ke liye ek.

**Interview follow-up.** Common hisse ki length kaise chhapoge? Jab jawab `YES` ho, common hissa `a` aur `c` me se bade par shuru hota hai aur `b` aur `d` me se chhote par khatam. Uske points ki ginti `end - start + 1` hai. Jab jawab `NO` ho, length 0 hai.

**Ye test karne ke liye ki 2 closed stretches milte hain, check karo ki har ek doosre ke khatam hone tak shuru ho jaata hai: `a <= d && c <= b`.**
