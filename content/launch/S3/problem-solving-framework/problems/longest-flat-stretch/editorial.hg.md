## Samasya

**Ek survey team ek line me lage `n` posts par sadak ki oonchai naapti hai. Flat stretch lagataar posts ka aisa group hai jinki oonchai same ho. Sabse lambe flat stretch ki length aur wo post print karo jahan se wo shuru hota hai. Agar kai stretches ki length sabse lambi ho, to sabse pehle wala print karo.**

```
Input:
8
3 3 5 5 5 2 5 5

Output:
3 3
```

Stretches hain `3 3` (post 1 se 2), `5 5 5` (post 3 se 5), `2` (post 6) aur `5 5` (post 7 se 8). Sabse lamba length 3 ka hai aur post 3 se shuru hota hai. Dhyan do ki post 7 aur 8 ke 5 pehle wale 5s se nahi judte: post 6 stretch tod deta hai.

Hum is chapter ke 4 steps follow karte hain: samjho, plan karo, code karo, jaancho.

## Samasya samjho

**Step 1: samjho.** Dobara bolo.

> **Note:** Restatement: "list ko barabar padosiyon ke blocks me kaato; sabse bade block ka size aur pehla index batao, tie par pehla wala". **Lagataar** shabd hi chaabi hai. Door door ki barabar oonchaiyan saath nahi gini jaati.

Statement ko tod kar dekho:

- **Lagataar posts, same oonchai.** Order matter karta hai; sort nahi kar sakte.
- **Do numbers print karne hain.** Pehle length, phir shuru wala post.
- **Posts 1 se numbered hain.** Code me arrays 0 se shuru hote hain, isliye print karte waqt 1 jodte hain.
- **Tie: sabse pehla jeetta hai.** Ye niyam code badalta hai, aage dekhenge.

### Input ke sawaal

- Kitne posts? **1 se 10^5.**
- Kitni oonchai? **1 se 10^6.** `int` me aati hai.
- Kya stretch ki length 1 ho sakti hai? **Haan.** Akela post bhi ek stretch hai.

### Output ke sawaal

- Agar har post ki oonchai alag ho? Har stretch ki length 1 hai, to jawab `1 1` hai.
- Agar har post ki oonchai same ho? Jawab `n 1` hai.

## Hal tak pahuncho

**Step 2: plan karo.** Chhote examples, edge cases, brute force, observation.

**Example 1:** `4 4 1 7 7 5` → `2 1`.

**Kyun ye example?** 2 stretches ki length 2 hai: post 1 se 2 aur post 4 se 5. Niyam kehta hai sabse pehla jeetega, to hum post 1 print karte hain.

**Example 2:** `1 2 3 3 3` → `3 3`.

**Kyun ye example?** Sabse lamba stretch aakhri wala hai. Uske baad koi alag oonchai nahi aati jo use "khatam" kare, aur isse code karne ka ek aam tareeka toot jaata hai.

**Example 3:** `6 6 7 6 6` → `2 1`.

**Kyun ye example?** Kul 4 posts ki oonchai 6 hai, par lagataar nahi. Jawab 2 hai, 4 nahi.

Is step me mile edge cases:

- Sirf 1 post: jawab `1 1`.
- Saare posts barabar: jawab `n 1`.
- Saare posts alag: jawab `1 1`.
- Sabse lamba stretch bilkul end me.
- Sabse lambi length par tie.

### Brute force

Har post `i` se ek walk shuru karo, aur daayein chalo jab tak oonchai same rahe:

```
best = 0
for i in 0 .. n-1:
    j = i
    while j < n and h[j] == h[i]: j = j + 1
    if j - i > best: best = j - i, start = i
```

Ye sahi hai, aur strict `>` sabse pehla start rakhta hai. Par agar saare 10^5 posts barabar hon, to post `i` se walk end tak jaati hai. Ye lagbhag n²/2 = 5 · 10^9 steps hain. Bahut dheema.

### Optimal

**Observation:** brute force ek hi stretch ko kai baar chalta hai. Jab hum kisi stretch ke andar post `i` se shuru karte hain, to bas pehle se naape gaye stretch ka chhota tukda dekhte hain. Isliye har stretch ko sirf ek baar, uske pehle post se, naapna chahiye.

Posts par ek baar chalo. `runStart` rakho, yaani current stretch ka pehla post. Har post `i` par, agar `h[i]` `h[i − 1]` se alag hai, to `runStart` se `i − 1` tak ka stretch abhi khatam hua. Uski length `i − runStart` hai. Use best se milao, phir `i` se naya stretch shuru karo.

Ek jaal hai. **Aakhri stretch ko kabhi alag oonchai nahi milti**, isliye "abhi khatam hua" wali jaanch uske liye kabhi nahi chalti. Ise ek deewar se theek karte hain: `i` ko `n` tak chalne do, aur `i == n` ko "stretch yahan khatam" maano. Ab har stretch, aakhri wala bhi, ek hi code se band hota hai.

Ek lalchane wala badlaav hai `>=` se milana, taaki "barabar bhi chalega". **Lekin ye galat jawab deta hai!** `4 4 1 7 7 5` par post 4 wale stretch ki length post 1 wale jitni hai, aur `>=` pehle wale ko badal deta hai. Output `2 4` ban jaata hai. Sirf strict `>` sabse pehla stretch rakhta hai.

> **Note:** Khatam hone ki shart "`i == n` ya oonchai badli" ek aam pattern hai. Jab bhi ek pass me padosiyon ko group karo, poochho: aakhri group ko kaun band karega?

## Code likho

**Step 3: code karo.** Helper ke saath pseudocode:

```
longestFlat(h):
    bestLen = 0, bestStart = 0, runStart = 0
    for i in 1 .. n:
        if i == n or h[i] != h[i-1]:
            runLen = i - runStart
            if runLen > bestLen: bestLen = runLen, bestStart = runStart
            runStart = i
    return bestLen, bestStart + 1
```

Ye jaanch lo:

- Kya loop **`i == n`** tak, usko milakar, chalta hai? Aur kya `i == n` `h[i]` se **pehle** jaancha jaata hai? Warna `h[n]` array ke bahar padha jaata hai.
- Kya comparison **strict** `>` hai?
- Kya start `bestStart + 1` print hota hai, yaani post number, index nahi?
- Kya `n = 1` chalta hai? Loop ek baar, `i = 1 = n` ke saath, chalta hai aur `1 1` deta hai.
- C++ me `ios::sync_with_stdio(false)` ke baad `cin` se padho. Java me `StreamTokenizer` lo, `Scanner` nahi.

[[code-tabs]]

> **Note:** C++ aur Java me `||` operator pehle true hisse par ruk jaata hai. Isliye `i == n || h[i] != h[i - 1]` kabhi `h[n]` ko nahi chhoota. 2 hisse ulat do to C++ program array ke aage padhta hai, aur Java program exception phenkta hai.

## Jaancho aur seekho

**Step 4: jaancho.** Samples chalao. Step 2 ke edge cases chalao: 1 post, saare barabar, saare alag, sabse lamba end me, aur tie. Phir 1 se 3 tak ki oonchai wali random chhoti lists par brute force ke against stress test karo. Itni kam oonchaiyon se lambe stretches aur ties lagbhag har test me aate hain.

Chalo code ko `5 5 2 2 2 9 9` par dekhte hain.

[[visual:flat-stretch-dry-run]]

**Time complexity:** O(n), ek pass. Lambe stretches par brute force O(n²) tha.

**Space complexity:** oonchaiyon ke liye O(n).

Har step se kya mila:

- **Samjho** ne "lagataar" shabd aur tie ka niyam pakda.
- **Plan** ne aakhri stretch ka jaal aur observation "har stretch ek baar naapo" dhoondha.
- **Code** ne har stretch ko ek hi jagah band kiya, `i == n` par deewar ke saath.
- **Jaancho** ne ties se bhari lists par brute force se milaya.

Aam galtiyan:

- Aakhri stretch band karna bhoolna.
- `>=` lena, jo tie par sabse baad wala stretch rakhta hai.
- Post number ki jagah 0-based index print karna.

Is chapter ke related problems: `smallest-missing-roll` (edge cases jawab tay karte hain) aur `window-of-k-sum` (list par ek aur single pass).

Interview follow-ups:

- Agar tie par sabse baad wala stretch jeete? `>` ko `>=` kar do. Bas ek character, isliye tie ka niyam dhyan se padho.
- Agar stretch me padosiyon ki oonchai me zyada se zyada 1 ka farak chal sake? Wahi pass rakho, aur sirf "kya stretch khatam hua?" wali jaanch badlo.

**Har one-pass grouping me poochho ki aakhri group ko kaun band karega.**
