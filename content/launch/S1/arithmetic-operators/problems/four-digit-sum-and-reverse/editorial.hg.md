## Samasya

**Token number `n` me theek 4 digits hain. Ek line me 2 numbers chhapo: uske digits ka sum, aur `n` ulta likha hua ek poore number ki tarah (yaani `1200` se `21`).**

```text
Input:  4721
Output: 14 1274
```

2-digit wali problem me sirf 2 tukde the: `n / 10` aur `n % 10`. 4 digits me beech wale digits ko dono operators ek saath chahiye. Ye is chapter ka poora digit toolkit hai.

## Samasya samjho

**Input.** Ek poora number `n`, 1000 se 9999 tak. Starter ne ise pehle hi `int` me padh liya hai.

- Kya pehla digit kabhi 0 hota hai? **Nahi.** `n` kam se kam 1000 hai, isliye thousands digit 1 se 9 hai.
- Kya baaki digits 0 ho sakte hain? **Haan**, koi bhi. `n` ke aakhir ka 0 ulte number ke aage pahunch jaata hai, aur phir hat jaata hai.
- Kya overflow ka khatra hai? Nahi. Sum zyada se zyada 9 × 4 = 36 hai aur ulta number zyada se zyada 9999.

**Output.** Ek line: digit sum, ek space, phir ulta number. Sum **pehle** aata hai.

**Process.** `n` ko 4 digits me todo, unhe jodo, aur unhi 4 digits se ulta number banao.

> **Note:** Kisi bhi digit ka pattern hai "bhaag do taaki wo aakhir me aa jaaye, phir `% 10` se sirf use rakho". 4721 ka hundreds digit: 4721 / 100 = 47 se 7 aakhir me aata hai, aur 47 % 10 = 7 use rakhta hai.

Chalo digits ko left se naam dete hain: `d1` thousands, `d2` hundreds, `d3` tens aur `d4` ones. Tab n = d1 × 1000 + d2 × 100 + d3 × 10 + d4. Ye bas primary school wala place value hai.

| Digit | Code | For 4721 |
|---|---|---|
| thousands `d1` | `n / 1000` | 4 |
| hundreds `d2` | `n / 100 % 10` | 7 |
| tens `d3` | `n / 10 % 10` | 2 |
| ones `d4` | `n % 10` | 1 |

## Hal tak pahuncho

Chalo kuch tokens haath se try karte hain.

**Udaharan 1:** `4721` → `14 1274`

Kyun ye example? Ye pehla sample hai, 4 alag digits ke saath aur bina zero ke. Sum 4 + 7 + 2 + 1 = 14. Ulta: ones digit 1 thousands ki jagah jaata hai, aur aise hi aage: 1 × 1000 + 2 × 100 + 7 × 10 + 4 = 1274.

**Udaharan 2:** `1200` → `3 21`

Kyun ye example? Ye doosra sample hai, aur zero dikhata hai. Sum 1 + 2 + 0 + 0 = 3. Ulta: 0 × 1000 + 0 × 100 + 2 × 10 + 1 = 21. 4 digits agal-bagal chhapne par `0021` dikhta.

**Udaharan 3:** `5005` → `10 5005`

Kyun ye example? **Beech** ke zero gayab nahi hote. 5005 ulta 5005 hai: 2 zero dono paanch ke beech rehte hain. Sirf wo zero hatte hain jo aage pahunchte hain, aur number banane wala formula ye khud sambhal leta hai.

**Udaharan 4:** `1234` → `10 4321`

Kyun ye example? Ye sabse aam chook pakadta hai: hundreds digit ko `% 10` ke bina `n / 100` likhna. Usse 2 ki jagah 12 aata hai, aur sum 1 + 12 + 3 + 4 = 20 ho jaata hai. Har digit 0 se 9 ke beech hona chahiye; agar koi nahi hai, to ek `% 10` chhoot gaya hai.

**Observations.**

- Har beech wale digit ko 2 steps chahiye: use aakhir me laane ke liye `/`, baaki kaatne ke liye `%`.
- `/` aur `%` ek hi level par hain, isliye `n / 100 % 10` left se right `(n / 100) % 10` ki tarah chalta hai. Brackets ki zarurat nahi.
- Number ulta karne se sum nahi badalta. 4721 aur 1274 dono ka digit sum 14 hai.

### Brute force

Token ko text maano, jaise kaagaz par karte:

```text
READ n as text, for example "1200"
sum ← 0
FOR each character c of the text:
    sum ← sum + (value of c as a digit)
backwards ← the text in reverse order   ("0021")
PRINT sum, backwards as a number        (3 21)
```

Ye chalta hai aur achha checker hai. Par isme loops aur text tools chahiye jo aapne abhi nahi dekhe, aur aage ki problems (jaise "kya digit sum even hai?") text se zyada numbers ke saath aasaan hain.

### Optimal

```text
READ n
d1 ← n / 1000
d2 ← (n / 100) % 10
d3 ← (n / 10) % 10
d4 ← n % 10
PRINT d1 + d2 + d3 + d4, then d4 × 1000 + d3 × 100 + d2 × 10 + d1
```

**Ek galat mod.** "Mere paas 4 digits hain, to main bas unhe ulta chhaap deta hoon." C me: `printf("%d %d%d%d%d", s, d4, d3, d2, d1)`. 4721 ke liye ye `14 1274` chhaapta hai, perfect. 1200 ke liye ye `3 0021` chhaapta hai. Board numbers dikhata hai, aur number kabhi 0 se shuru nahi hota.

**Ek aur galat mod.** Beech wale digit par `% 10` bhool jaana, jaise Udaharan 4 me. 4721 ke liye `n / 100` 47 hai. Tab program `54 1674` chhaapta hai, aur dono numbers galat hain. Ek chhoota hua operator poori line bigaad deta hai.

> **Note:** Ek jaldi self-check: todne ke baad har digit 0 se 9 tak hona chahiye, aur `d1 × 1000 + d2 × 100 + d3 × 10 + d4` se wapas `n` milna chahiye. Agar koi bhi check fail ho, to baaki kuch bhi karne se pehle todna theek karo.

**Teesra galat mod.** Ulta number pehle aur sum baad me chhapna. Numbers sahi hain, par line `1274 14` hai, aur judge poori line compare karta hai.

## Code likho

Kaam 6 chhoti lines ka hai. Submit se pehle ye check karo:

- Kya 4 digits `n / 1000`, `n / 100 % 10`, `n / 10 % 10` aur `n % 10` hain?
- Kya ulta number `* 1000`, `* 100`, `* 10` se ek number ki tarah bana hai?
- Kya sum pehle chhapa hai, phir ek space, phir ulta number?
- JavaScript me kya maine har `% 10` se pehle `Math.floor` use kiya? JS ka `/` fraction rakhta hai.
- Kya maine `1200` (aakhir me zero) aur `5005` (beech me zero) test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `4721` par dry-run karte hain.

[[visual:chai-token-dry-run]]

| Step | n | d1 | d2 | d3 | d4 | s | rev | printed |
|---|---|---|---|---|---|---|---|---|
| read | 4721 | – | – | – | – | – | – | – |
| digits | 4721 | 4 | 7 | 2 | 1 | – | – | – |
| sum | 4721 | 4 | 7 | 2 | 1 | 14 | – | – |
| rev | 4721 | 4 | 7 | 2 | 1 | 14 | 1274 | – |
| print | 4721 | 4 | 7 | 2 | 1 | 14 | 1274 | `14 1274` |

Ab kaagaz par `1200` karo: d1 = 1, d2 = 2, d3 = 0, d4 = 0, s = 3, rev = 0 + 0 + 20 + 1 = 21. Chhapi line `3 21` hai.

**Time complexity (samay) kya hai?** O(1). Har 4-digit token ke liye `/`, `%`, `*` aur `+` ki ek fixed ginti.

**Space complexity kya hai?** O(1): 7 chhote `int` boxes.

**Dilchasp observations.**

- `n` aur uske ulte number me hamesha 9 ke multiple ka fark hota hai, jaise 2-digit problem me. 4721 − 1274 = 3447 = 383 × 9.
- Ek number aur uska digit sum 9 se bhaag dene par same remainder chhodte hain. 4721 % 9 = 5 aur 14 % 9 = 5. Ye purana "nau ka check" hai.
- Loop ke saath, yahi `% 10` aur `/ 10` steps kisi bhi lambai ke number par chalte hain. Wahi S1 me aage digit chapter hai.

**Aam galtiyan.**

- Digits agal-bagal chhapna, jo aage ke zero rakh leta hai.
- Hundreds digit ke liye `% 10` ke bina `n / 100`.
- 2 numbers galat order me chhapna.
- JavaScript me `Math.floor` ke bina `n / 100 % 10`, jo 4721 ke liye lagbhag 7.21 deta hai.

> **Note:** Digit problems me hamesha ek aisa number test karo jiske aakhir me zero hon aur ek jiske beech me zero hon. Ye alag-alag galtiyan todte hain.

**Related problems.** `swap-digits-two-digit` 2-digit version hai, sirf `/ 10` aur `% 10` ke saath. `day-of-week-after` `%` ko digit kaatne ke bajaye wrap karne ke liye use karta hai.

**Interview follow-up.** Kaise check karoge ki token "palindrome" hai, yaani ulta bhi wahi? `n` ko `rev` se compare karo: 1001 aur 5005 hain, 4721 nahi. Wo test aap aage ke ek chapter me `if` se likhoge.

**Digit nikaalo "bhaag do, phir `% 10`" se, aur naya number place values se banao, taaki aage ke zero apne aap gayab ho jaayein.**
