## Samasya

**2 players har ek ek move dikhate hain: `R` (patthar), `P` (kaagaz) ya `S` (kainchi). Patthar kainchi todta hai, kaagaz patthar dhakta hai, kainchi kaagaz kaatti hai. Pehla move jeete to `FIRST`, doosra jeete to `SECOND`, aur moves ek jaise hon to `DRAW` chhapo.**

```text
Input:  S P
Output: FIRST
```

Ye khel sabne khela hai, isliye niyam aasaan lagte hain. 9 mumkin jode hain aur 3 jawab. Kaam hai un 9 jodon ko kam se kam conditions me 3 groups me baantna, aur koi joda galat group me na chhodna.

## Samasya samjho

**Input.** Ek line me 2 letters, `a` aur `b`. Starter ne inhe pehle hi padh liya hai. C, C++ aur Java me ye `char` values hain; Python aur JavaScript me 1-letter strings.

- Kya dono moves ek jaise ho sakte hain? **Haan.** `R R`, `P P` aur `S S` sab allowed hain, aur har ek draw hai.
- Kya letters hamesha capital hain? **Haan.** Sirf `R`, `P` aur `S` aate hain.
- Kya order matter karta hai? **Haan.** `R S` pehle player ki jeet hai, par `S R` doosre ki.

**Output.** Ek shabd: `FIRST`, `SECOND` ya `DRAW`.

**Process.** Draw check karo. Draw nahi hai to check karo ki kya pehla move doosre ko harata hai. Agar nahi, to doosra move hi jeeta hoga.

> **Note:** Jab moves alag hon, to bilkul ek player jeetta hai. Koi chautha result nahi hai. To jab pata chal jaaye ki draw nahi hai aur pehla player nahi jeeta, to `SECOND` ke liye kuch test karne ki zaroorat nahi: wo bas `else` hai.

## Hal tak pahuncho

Chalo kuch rounds haath se khelte hain.

**Udaharan 1:** `R P` → `SECOND`

Kyun ye example? Ye pehla sample hai. Moves alag hain. Kaagaz patthar ko dhak leta hai, isliye doosra player jeetta hai. Dhyaan do ki yahan winning joda `P R` hai, par input me wo `R P` ki tarah, ulta, aata hai. Table ko ulta padhna is problem ki sabse aasaan galti hai.

**Udaharan 2:** `S P` → `FIRST`

Kyun ye example? Ye doosra sample hai. Kainchi kaagaz kaatti hai, aur kainchi pehli jagah par hai, isliye `FIRST`. Agar tumhare code me kaagaz-kainchi wala joda ulta hai, to ye sample use turant pakad leta hai.

**Udaharan 3:** `R R` → `DRAW`

Kyun ye example? Barabar moves wo case hai jo log bhool jaate hain. `R R` winning table me hai hi nahi. Agar code sirf "kya pehla move jeeta?" check kare aur baaki sab `else` me daal de, to draw `SECOND` ban kar nikalta hai.

**Udaharan 4:** `S R` → `SECOND`

Kyun ye example? Patthar kainchi todta hai, aur patthar doosra move hai. `R S` → `FIRST` ke saath milkar ye dikhata hai ki 2 letters badalne se jawab badal jaata hai, jab tak moves barabar na hon.

Ye raha poora khel ek table me: rows pehla move hain, columns doosra.

| a \ b | R | P | S |
|---|---|---|---|
| R | DRAW | SECOND | FIRST |
| P | FIRST | DRAW | SECOND |
| S | SECOND | FIRST | DRAW |

**Observations.**

- 3 draws diagonal par baithe hain: `a == b`. Ek comparison un sabko pakad leta hai.
- Baaki 6 jodon me se bilkul 3 pehle player ki jeet hain: `R S`, `P R`, `S P`. Ye statement ki rule table ki 3 rows hain.
- Aakhri 3 jode doosre player ki jeet hain. Hamein unhe kabhi list nahi karna padta.

To faisla 3 sidhiyon wali ek `else-if` ladder hai: draw, pehla jeeta, warna doosra jeeta. Order matter karta hai: draw wali seedhi pehle aani chahiye, taaki barabar moves kabhi baaki sidhiyon tak na pahunchen.

### Brute force

Upar wali 3 × 3 table program me copy kar do, saare 9 jode, aur diya hua joda dhoondo:

```text
table ← {
  (R,R): DRAW,   (R,P): SECOND, (R,S): FIRST,
  (P,R): FIRST,  (P,P): DRAW,   (P,S): SECOND,
  (S,R): SECOND, (S,P): FIRST,  (S,S): DRAW
}
PRINT table[(a, b)]
```

Ye bilkul seedha hai: kuch nikaala nahi jaata, har joda haath se likha hai. Isliye ye achha checker hai, kyunki ye ladder ke saath koi logic share nahi karta. Par 9 entries matlab typo ke 9 mauke, aur ladder ko sirf 4 chhote comparisons chahiye.

### Optimal

```text
READ a, b
IF a = b THEN
    ans ← "DRAW"
ELSE IF (a = R AND b = S) OR (a = P AND b = R) OR (a = S AND b = P) THEN
    ans ← "FIRST"
ELSE
    ans ← "SECOND"
PRINT ans
```

Har winning joda 2 tests ka `&&` hai, aur 3 jode `||` se jude hain. Har jode ke aas paas brackets zaroori nahi hain, kyunki `&&` `||` se pehle hota hai, par wo matlab saaf kar dete hain.

`switch` bhi chalta hai. Pehle move par switch karo, aur har case me wo ek move test karo jise wo harata hai. Jaise, `case 'R'` me pehla player sirf tab jeetta hai jab `b == 'S'` ho. Har case `break` par khatam hona chahiye.

**Ek galat mod: ek joda ulta.** `(a == 'S' && b == 'P')` ki jagah `(a == 'P' && b == 'S')` likhna kehta hai ki kaagaz kainchi ko harata hai. Tab sample `S P` `SECOND` chhaapta hai. Winning joda type karte waqt niyam bol kar dohraao: "kainchi kaagaz kaatti hai", to pehle `S`, phir `P`.

**Ek aur galat mod: draw wali seedhi nahi.** Pehle `a == b` ke bina, `R R` winning joda nahi hai, isliye wo `else` me girta hai aur `SECOND` chhaapta hai.

**Teesra galat mod: `break` ke bina `switch`.** C, C++ aur Java me `break` ke bina case agle case me gir jaata hai. `R S` ke liye `R` case `FIRST` set karta hai, phir `P` aur `S` cases bhi chalte hain aur use `SECOND` se badal dete hain.

> **Note:** Java me 2 `String` values par `==` poochhta hai "kya ye ek hi object hain?", na ki "kya inme same letters hain?". Input se padhi strings naye objects hain, isliye `a` me `R` hone par bhi `a == "R"` false hai. Starter ki tarah `char` values use karo, ya `a.equals("R")`.

## Code likho

Submit karne se pehle ye check karo:

- Kya draw test `a == b` sabse pehle aata hai?
- Kya 3 winning jode bilkul `R S`, `P R` aur `S P` hain, har jode ke andar isi order me?
- Kya `SECOND` saada `else` hai, bina apne test ke?
- Agar `switch` use kiya, to kya har case `break` par khatam hota hai?
- Java me kya tum `char` values compare karte ho, ya strings ke liye `equals` use karte ho?
- Kya `R R` par `DRAW`, aur `S P` par `FIRST` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `R P`, par code ka dry run karte hain.

[[visual:hand-game-dry-run]]

| Step | a | b | ans |
|---|---|---|---|
| read | R | P | – |
| same | R | P | – |
| first | R | P | – |
| second | R | P | SECOND |

`a == b` false hai. Phir har winning joda false hai: `R S` ke liye `b` ko `S` hona chahiye, `P R` aur `S P` ke liye `a` ko `P` ya `S`. To `else` chalta hai aur `SECOND` chhapta hai.

**Time complexity (samay) kya hai?** O(1): single letters ke zyada se zyada 7 comparisons. Brute force bhi O(1) hai, bas ek lookup.

**Space complexity kya hai?** O(1): 2 letters aur ek jawab. Brute force 9 entries ki table rakhta hai.

**Tests kaise bane hain.** Sirf 9 alag inputs hain, aur tests saare 9 cover karte hain. Hidden tests har jaal par nishana lagate hain: 3 draws, har jode ke dono order, aur wo jode jo ulta niyam ya missing `break` galat karta hai.

**Dilchasp observations.**

- Khel ek circle hai: `R` `S` ko harata hai, `S` `P` ko, `P` `R` ko. Har move bilkul ek move ko harata hai aur bilkul ek se haarta hai.
- Is circle ki wajah se numbers ke saath ek badhiya trick hai. `R = 0`, `P = 1`, `S = 2` likho. Tab `(x − y + 3) % 3` draw par 0 hai, pehla move jeete to 1, aur doosra jeete to 2. `P R` check karo: (1 − 0 + 3) % 3 = 1, `FIRST`.

**Aam galtiyan.**

- Winning joda ulta type karna.
- Draw check nahi.
- `break` ke bina `switch` cases.
- Java strings par `==`.
- 3 results ko poori conditions se test karna, aur us extra, bekaar wali me typo kar dena.

> **Note:** Chhote, fixed input space wale faisle me har input test karo. Yahan wo sirf 9 lines hain, aur saara shak door ho jaata hai.

**Related problems.** `cheapest-data-plan` me bhi barabar wale case, tie, ka khaas niyam hai. `king-moves-count` squares ko corner, edge aur andar me baantta hai, ek aur chhota cases ka set jise poora cover karna hai.

**Interview follow-up.** Is khel ke 5-move version ki tarah 2 aur moves kaise jodoge? Number trick ke saath moves ko 0 se 4 tak ek circle me number do jahan har move apne theek pehle wale 2 moves ko harata hai. Tab `(x − y + 5) % 5` draw par 0 hai, pehla jeete to 1 ya 2, aur doosra jeete to 3 ya 4. 25 jodon ki table, ya 10 winning jodon ki ladder bhi chalegi, par circle code ko chhota rakhta hai.

**Pehle draw check karo, pehle player ke sirf 3 winning jode likho, aur `SECOND` ko saada `else` rehne do.**
