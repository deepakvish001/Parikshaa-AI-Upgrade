## Samasya

**Nani ka achaar ka martaban `d` din se dhoop me hai, 0 se 10^6 tak. Ise poore weeks aur bache din me chhapo: `w d`, jahan bache din 7 se kam hon.**

```text
Input:  45
Output: 6 3
```

Ye "units me todo" wali sabse chhoti problem hai. Isme sirf ek `/` aur ek `%` hai. Kyunki ye itni chhoti hai, yahi sabse achhi jagah hai ye dekhne ki ki har operator bilkul kya karta hai.

## Samasya samjho

**Input.** Ek poora number `d`. Starter ne ise pehle hi padh liya hai.

- `d` kitna bada ho sakta hai? 10^6 tak. Ye `int` me khoob jagah ke saath fit hota hai, aur weeks bhi.
- Kya `d` 0 ho sakta hai? **Haan.** Martaban abhi abhi chhat par gaya. Jawab `0 0` hai.
- Kya `d` 7 se kam ho sakta hai? **Haan.** Tab 0 poore weeks hain, aur saare din "bache" hain.

**Output.** Ek line: weeks, ek space, bache din. Weeks pehle aate hain.

**Process.** Dino ko 7 ke dher me baanto. Poore dher gino. Jo khule din dher nahi banate unhe gino.

Nani ka deewar wala calendar socho. Har row 1 week hai. Wo ek ek din par tick lagati hain. Jab row bhar jaati hai, wo agli row par jaati hain. Aakhir me, poori rows ki ginti weeks hai, aur aakhri adhoori row ke ticks bache din hain.

> **Note:** Integer division jawab deta hai "kitne poore group?". Remainder jawab deta hai "kitne khule hain?". Is problem me bilkul yahi 2 numbers maange gaye hain, isliye poora jawab `d / 7` aur `d % 7` hai.

## Hal tak pahuncho

Chalo kuch values haath se karte hain.

**Udaharan 1:** `45` → `6 3`

Kyun ye example? Ye pehla sample hai. 45 / 7 = 6, kyunki 6 × 7 = 42 fit hota hai aur 7 × 7 = 49 nahi. 45 % 7 = 45 − 42 = 3. To `6 3`.

**Udaharan 2:** `14` → `2 0`

Kyun ye example? Ye doosra sample hai. 14 bilkul 2 weeks hai, isliye remainder 0 hai. Ye dikhata hai ki 0 bhi chhapna padta hai.

**Udaharan 3:** `6` → `0 6`

Kyun ye example? Ye bina kisi poore week ki sabse badi value hai. Weeks 0 hain aur bache din 6, jo 7 ka remainder kabhi bhi sabse bada ho sakta hai.

**Udaharan 4:** `365` → `52 1`

Kyun ye example? Ek poora saal. 52 × 7 = 364, isliye 1 din bachta hai. Isiliye har saal ek tareekh 1 weekday aage khisakti hai (leap year me 2).

**Observations.**

- `d % 7` hamesha 0 se 6 hai. Ye kabhi 7 nahi ho sakta, kyunki 7 khule din 1 aur poora week bana dete.
- `d / 7` har 7 din me 1 badhta hai. `d % 7` 0, 1, 2, 3, 4, 5, 6 ginta hai aur phir 0 se shuru hota hai.
- Dono 2 numbers `d` ko wapas banate hain: `w * 7 + left` hamesha `d` hai. Ye aapka sabse achha check hai.
- Agar `d` 7 ka multiple hai, to `left` 0 hai.

### Brute force

Wahi karo jo Nani apne calendar ke saath karti hain:

```text
w ← 0, left ← 0
REPEAT d times:
    left ← left + 1
    IF left = 7: w ← w + 1, left ← 0
PRINT w, left
```

Ye saaf taur par sahi hai: ye step-by-step calendar hi hai. Par isme loop aur `if` chahiye, jo S1 me aage aate hain. Aur 10^6 din ke liye ye 10^6 steps leta hai. Chhote inputs ke liye ye achha checker hai, wo jawab nahi jo humein chahiye.

### Optimal

```text
READ d
w    ← d / 7
left ← d % 7
PRINT w, " ", left
```

Isme aur kuch nahi hai. `/` saari "poori row" wali ginti ek step me kar deta hai, aur `%` aakhri row ke ticks deta hai.

**Ek galat mod (Python).** `w = d / 7`. Python 3 me `/` hamesha decimal number deta hai: `45 / 7` `6.428571428571429` hai. Judge ko `6` chahiye. Python ka poore number wala division `//` hai. `14 / 7` bhi `2.0` deta hai, jo exact checker ke liye `2` nahi hai.

**Ek aur galat mod.** Kuch log bache din weeks ghata kar nikalte hain: `left = d - w`. Par `w` weeks ginta hai, aur har week 7 din ka hai. Sahi roop `left = d - w * 7` hai, jo bilkul `d % 7` ka matlab hai. `d - w` ke saath sample `45` `6 39` chhaapta hai, aur 39 saaf taur par 7 se kam nahi hai.

**Ek chhoti chook.** `w` se pehle `left` chhapna. Statement kehta hai weeks pehle. `45` par ye `3 6` chhaapta hai. Print line likhne se pehle output ka order do baar padho.

> **Note:** C, C++ aur Java me 2 `int` values ke beech `/` pehle se decimal hissa kaat deta hai, isliye wahan `45 / 7` `6` hai. Wahi line Python ya JavaScript me fraction rakhti hai. Language badlo to check karo ki `/` kya karta hai.

## Code likho

Submit se pehle ye check karo:

- Weeks poore number wale division se: C, C++, Java me `/`; Python me `//`; JavaScript me `Math.floor(d / 7)`.
- Bache din `% 7` se, taaki value 0 se 6 ho.
- Pehle weeks, phir bache din, ek space ke saath.
- Output me koi shabd nahi.
- `0`, `6` aur `7`, pehle week ke aas paas ki values, test ki.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `45` par dry-run karte hain.

[[visual:pickle-weeks-dry-run]]

| Step | d | w | left | printed |
|---|---|---|---|---|
| read | 45 | – | – | – |
| weeks | 45 | 6 | – | – |
| days | 45 | 6 | 3 | – |
| print | 45 | 6 | 3 | `6 3` |

Table check karo: 6 × 7 + 3 = 45. Badhiya.

Ab sabse badi value kaagaz par try karo: `1000000`. 7 × 142857 = 999999, isliye `w` 142857 hai aur 1 din bacha. Jawab `142857 1` hai.

**Time complexity (samay) kya hai?** O(1). Kisi bhi `d` ke liye ek division, ek remainder, ek print. Brute force O(d) tha.

**Space complexity kya hai?** O(1): 3 `int` boxes.

**Dilchasp observations.**

- `d % 7` weekday ka pattern batata hai. Agar martaban Monday ko chadha, to `d` din baad phir Monday tabhi hai jab `d % 7` 0 ho.
- 7 ke multiple ke aas paas ki values (jaise 6, 7, 8 ya 13, 14, 15) wahan hain jahan bugs dikhte hain. Achhe tests wahin baithte hain.
- Yahi 2 lines kisi bhi group size par chalti hain. Sirf 7 badalta hai: saal ke months ke liye 12, din ke hours ke liye 24.

**Aam galtiyan.**

- Python `/` ka `6.428571428571429` chhapna.
- `d % 7` ki jagah `left = d - w`.
- 2 numbers galat order me chhapna.
- Shabdon ke saath `6 weeks 3 days` chhapna.

> **Note:** Jo value 7 se neeche rehni chahiye, wo lagbhag hamesha `% 7` se aati hai. Jab statement aapko "se kam" wala niyam de, to wo `%` dhoondho jo use sach banata hai.

**Related problems.** `notes-change-breakdown` is idea ko notes ke 3 sizes me chain karta hai. `seconds-to-hms` ise 2 sizes, 3600 aur 60, ke saath karta hai.

**Interview follow-up.** "Agar aaj Wednesday hai, to `d` din baad kaunsa din hoga?" Dino ko Sunday = 0 se Saturday = 6 number do. Wednesday 3 hai. Jawab `(3 + d) % 7` hai. Brackets zaroori hain: unke bina `3 + d % 7` pehle remainder leta hai aur 9 de sakta hai, jo koi weekday nahi hai.

**Poore group `/` se, khule wale `%` se: weeks aur din bas `d / 7` aur `d % 7` hain.**
