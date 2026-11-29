## Samasya

**Quiz scoreboard Tagore House ka score recheck se pehle aur baad me dikhata hai. Ek variable `score` use karo: use purana score do aur `Before: <old>` chhapo, phir use naya score do aur `After: <new>` chhapo.**

```text
Input:  40 55
Output: Before: 40
        After: 55
```

Ek hi dabba `score` do baar chhapta hai. Beech me use nayi value milti hai.

## Samasya samjho

Output kismat se bhi sahi aa sakta hai. Is sawaal ka matlab hai ek dabbe ko samay ke saath value badalte dekhna, aur use sahi pal par chhapna.

**Input.** Ek line me do poore numbers. Starter ne inhe pehle hi `oldScore` aur `newScore` me padh liya hai.

- Kya score 0 ho sakta hai? **Haan.** Score 0 se 1000 tak hain.
- Kya naya score purane se chhota ho sakta hai? **Haan.** Recheck marks kam bhi kar sakta hai.
- Kya dono score barabar ho sakte hain? **Haan.** Tab dono line me ek hi number aata hai.
- Kya `int` inhe rakh leta hai? **Haan.** 1000 to 2147483647 ke saamne bahut chhota hai.

**Output.** Bilkul 2 line:

1. Shabd `Before`, ek colon, ek space, purana score.
2. Shabd `After`, ek colon, ek space, naya score.

**Process.** Ek variable, do values, ek fixed kram me:

```text
score ← oldScore
PRINT "Before: ", score
score ← newScore
PRINT "After: ", score
```

> **Note:** `=` ko "ban jaata hai" padho. `score = newScore` matlab "score naya score ban jaata hai". Ye na sawaal hai, na maths ka equation. Us line ke baad dabba apni purani value bhool chuka hai.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `40 55` → `Before: 40` aur `After: 55`

Kyun ye example? Ye sample hai. Score badhta hai, aur har line me alag number hai.

**Udaharan 2:** `70 65` → `Before: 70` aur `After: 65`

Kyun ye example? Score ghatta hai. Humara code dono numbers ki tulna nahi karta, isliye ghatna bilkul badhne jaisa hi chalta hai.

**Udaharan 3:** `25 25` → `Before: 25` aur `After: 25`

Kyun ye example? Score nahi badalta. Dono line me 25 hai. Galat program bhi ise kismat se pass kar sakta hai, isliye sirf barabar score test karna kaafi nahi.

**Udaharan 4:** `30 80` → `Before: 30` aur `After: 80`

Kyun ye example? Ye humara anti test hai. Neeche ki do aam galtiyan yahan dono alag output deti hain.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Variable ko chhapa ja sakta hai, badla ja sakta hai, aur phir chhapa ja sakta hai. Har print **us pal** ki value dikhata hai.
- Dono input variables kabhi nahi badalte. Sirf `score` badalta hai.
- Type ek baar likha jaata hai. C++ aur Java me pehli line `int score = oldScore;` hai, aur baad wali line sirf `score = newScore;`.

### Brute force

Sabse seedha tareeka `score` dabba chhod deta hai. Ye purana score `oldScore` se aur naya score `newScore` se chhaapta hai.

```text
PRINT "Before: ", oldScore
PRINT "After: ", newScore
```

Ye sahi output deta hai. Par ye wo idea chhod deta hai jiska abhyaas sawaal chahta hai: ek dabba jiski value badalti hai. Asli programs hamesha aise hi kaam karte hain. Chalta hua total, player ki lives, bank balance: har ek ek hi variable hai jo baar-baar update hota hai, har value ke liye naya variable nahi.

### Optimal

Ek dabba use karo aur kahani ke events ka kram follow karo: rakho, dikhao, badlo, dikhao.

```text
score ← oldScore      (score is 40)
PRINT "Before: ", score
score ← newScore      (score is 55)
PRINT "After: ", score
```

**Ek galat raasta.** Kuch learners pehle dono assignment likhte hain aur baad me dono print:

```text
score ← oldScore
score ← newScore
PRINT "Before: ", score
PRINT "After: ", score
```

`30 80` ke saath ye `Before: 80` aur `After: 80` chhaapta hai. Doosra assignment pehle print se pehle chal gaya, isliye 30 pehle hi ja chuka tha. **Seekh: print wo value dikhata hai jo uske chalne ke pal me hai, wo nahi jo dabbe me pehle thi.** Har print ko us value ke turant baad rakho jo use chahiye.

**Ek aur galat raasta.** Java me `System.out.print` line khatam nahi karta, par `System.out.println` karta hai. Agar pehli line ke liye `print` use kiya, to output ek hi line me `Before: 30 After: 80` ban jaata hai. Numbers sahi hain, par judge ko 2 ki jagah 1 line dikhti hai aur wo Wrong Answer kehta hai.

> **Note:** C++ me `int score = oldScore;` dabba banata hai. Usi block me baad me `int score = newScore;` likhna compile error hai, kyunki dabba pehle se hai. Doosri baar `int` mat likho.

## Code likho

Agar events ka kram saaf hai, to code 4 line ka hai. Submit se pehle ye check karo:

- Kya pehle print se pehle `score` ko `oldScore` mila?
- Kya pehla print `score = newScore` se pehle hai?
- Kya labels bilkul `Before: ` aur `After: ` hain, capital letter, colon aur ek space ke saath?
- Kya har line new line (`"\n"`, `endl`, `println`) par khatam hoti hai?
- Kya maine `score` ka type sirf ek baar likha?

[[code-tabs]]

> **Note:** Python me `print("Before:", score)` apne do items ke beech khud ek space daal deta hai. Isliye wahan colon ke baad space nahi jodte. C++ aur Java me space aap khud likhte ho, `"Before: "` ke andar.

## Jaancho aur seekho

Chalo sample `40 55` par code ka dry run karte hain.

[[visual:score-update-dry-run]]

| Kadam | oldScore | newScore | score | chhapa |
|---|---|---|---|---|
| read | 40 | 55 | – | – |
| `score = oldScore` | 40 | 55 | 40 | – |
| print | 40 | 55 | 40 | `Before: 40` |
| `score = newScore` | 40 | 55 | 55 | `Before: 40` |
| print | 40 | 55 | 55 | `Before: 40`, `After: 55` |

Chauthi row dekho. `score` 40 bhool chuka hai, par screen par ab bhi `Before: 40` hai. Chhapa hua output beete waqt ka record hai. Dabba sirf abhi ko jaanta hai.

**Time complexity (samay) kya hai?** O(1). 2 assignment aur 2 print hain, score kuch bhi hon.

**Space complexity kya hai?** O(1). Ek extra dabba, `score`.

**Dilchasp observations.**

- Barabar score "jaldi assign" wale bug ko chhupa dete hain. Isi liye tests me bahut se alag-alag score hain.
- Dono input waise hi rehte hain. Agar aage ki kisi line ko purana score phir chahiye, to `oldScore` me ab bhi hai.
- Ye "rakho, use karo, badlo, use karo" wali lay agle modules ke har loop ka dil hai.

**Aam galtiyan.**

- Pehle print se pehle `score` badal dena, jisse dono line me naya score aata hai.
- Java me `println` ki jagah `print`, jo 2 line ko jod deta hai.
- Colon chhoot gaya, ya uske baad space nahi (`Before:40`).
- C++ ya Java me doosre assignment se pehle phir se `int` likhna.

**Related sawaal.** Agar `swap-bench-partners` chhoot gaya ho to wapas jao (do dabbe aur ek temp). Phir `char-grade-card` try karo, jahan dabba number ki jagah ek character rakhta hai.

**Interview follow-up.** Agar board ko ye bhi dikhana ho ki kitne marks badle? Tab purane aur naye score ka antar chahiye. Subtraction agle operators wale chapter me aata hai. Mukhya baat yahin hai: jab `score` me nayi value aa gayi, wo purani nahi de sakta, isliye aap `oldScore` use karoge, jo kabhi nahi badla.

> **Note:** Jab koi test fail ho, har assignment ke baad ek print jodo aur value ko badalte dekho. Submit karne se pehle wo extra prints hata do.

**Variable abhi ke liye dabba hai, hamesha ke liye nahi: use us pal chhapo jab usme wo value ho jo aapko chahiye.**
