## Samasya

**`n` players scores ke saath ek circle me baithe hain. Har round me (jo sirf tab khela jaata hai jab kam se kam 3 players bache hon), har wo player jo dono abhi ke padosiyon se strictly kam hai nikal jaata hai, sab ek saath; jab koi round kisi ko nahi hatata to game ruk jaata hai. Har player ke liye wo round print karo jisme wo nikla, ya 0.**

```text
Input                  Output
1                      4 1 3 1 2 0 1 2 0
9
6 2 5 3 4 8 1 7 9
```

Round 1 players 2, 4 aur 7 (scores 2, 3 aur 1) ko hatata hai. Round 2 players 5 aur 8 ko hatata hai. Round 3 player 3 ko hatata hai, round 4 player 1 ko, aur players 6 aur 9 bachte hain: do players koi round nahi khelte.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal jawab tay karte hain: "kya ek round ke players saath nikalte hain ya ek-ek karke?", "barabar scores ka kya?" aur "game kab rukta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Players ek **circle** banate hain: player `n` aur player `1` padosi hain.
- Player ke **padosi** har taraf circle me **abhi bache** sabse paas ke players hain. Players nikalne par wo badalte hain.
- Ek round me player tab nikalta hai jab uska score **dono** padosiyon se **strictly kam** ho.
- Ek round ke saare nikalne wale **pehle** tay hote hain, round ki **shuruaat** ke padosiyon se, aur phir sab nikalte hain.
- Round ke liye **kam se kam 3** players chahiye. Jab koi round kisi ko nahi hatata, game ruk jaata hai.
- Hum har player ke liye **round number** print karte hain jisme wo nikla, ya `0`.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> knockoutRounds(int n, const vector<int>& score) {
    // the circle: nxt[p], prv[p]
    // repeat rounds: find this round's leavers, remove them together
    // return the round each player left in (0 = never)
}
```

Har line abhi nahi pata. Par ye pata hai ki circle sirf hatane se badalta hai, to circular doubly linked list fit baithti hai.

### Input ke baare me sawaal

- Kya `n` 1 ya 2 ho sakta hai? **Haan.** Tab koi round kabhi nahi khela jaata, aur har jawab 0 hai.
- Kya scores barabar ho sakte hain? **Haan**, aur barabar padosi player ko bachata hai.
- Kitne players? **Saare circles mila kar 10^5 tak.**
- Kitne circles? **10^4 tak**, har ek apne aap me.
- Kya scores seat ke kram me diye gaye hain? **Haan**: `i`-va number player `i` ka score hai.

### Round ke baare me sawaal

- Kya do padosi ek hi round me dono nikal sakte hain? **Nahi.** Agar `p` `q` se kam hai aur `q` `p` se kam hai, to ye namumkin hai. Yahi ek baat hatana simple banati hai, aur interview me ise zor se kehna faayde ka hai.
- Hatane ke baad kya bache players 2 se kam ho sakte hain? **Nahi.** Nikalne wale kabhi ek doosre ke bagal me nahi hote, to zyada se zyada aadhe players nikalte hain.
- Theek 2 players ke saath kya round hota hai? **Nahi.** Statement kam se kam 3 kehta hai.

### Output ke baare me sawaal

- Har circle ki ek line? **Haan**, `n` numbers ke saath.
- Kya round numbers bade ho sakte hain? **Haan**, lagbhag `n` tak, jab har round ek player nikle.

> **Note:** "Dono se strictly kam" aur "ek saath" wo do shabd hain jinhe zyaadatar galat solutions todte hain. Barabar scores rehte hain, aur jis player ko round ke beech me naya, chhota padosi milta hai us par agle round tak asar nahi hota.

Socho ki asli knockout table kaise chalti hai: har round ke baad organiser sirf un players ko dobara dekhta hai jinke opponents badle. Koi har round ke baad poora board dobara nahi jaanchta. Wahi rozmarra ki aadat theek wo trick hai jo is samasya ko tez banati hai.

Chalo kaam ko ek baar apne shabdon me kehte hain: **"circle ke saare strict local minimums ko baar baar ek saath hatao, aur likho ki har ek kab gaya."**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
scores: 3 1 2 5        (circle)
round 1: player 2 (1 < 3 and 1 < 2) leaves          -> 3 2 5
round 2: player 3 (2 < 3 and 2 < 5) leaves          -> 3 5
two players left: stop.          answer: 0 1 2 0
```

**Kyun ye example?** Ye "ek saath" dikhata hai. Jab player 2 nikalta hai, player 3 (score 2) ko baayen naya padosi 3 milta hai. Par round 1 me player 3 ko uske purane baayen padosi, score 1, se jaancha gaya, aur 2 1 se kam nahi. To player 3 round **2** me nikalta hai, round 1 me nahi.

```text
scores: 4 4 4
round 1: nobody is strictly lower than both neighbours   -> stop
answer: 0 0 0
```

**Kyun ye example?** Barabar scores ek doosre ko bachate hain. `<=` ke saath yahan sab "haar" jaate. Ye game rukne ka doosra tareeka bhi dikhata hai: teen players bache hain, par koi nikal nahi sakta, to aage khelne ka koi matlab nahi.

```text
scores: 5 1 4
round 1: player 2 leaves          -> 5 4
two players left: stop            answer: 0 1 0
```

**Kyun ye example?** Round 1 ke baad sirf do players bache hain. Player 3 (score 4) ke **dono** taraf player 1 (score 5) padosi hai aur wo usse kam hai, par round 2 nahi hai. Jo solution "kam se kam 3" niyam bhoolta hai wo player 3 ko bhi hata deta hai.

Haath se chalane ke liye hum pehla sample lenge: isme round 1 me teen nikalne wale, seat 9 aur seat 1 ke beech ka jod, aur kul chaar rounds hain.

Kuch observations:

- Players hatana baaki ka kram kabhi nahi badalta; ye sirf khaali jagah bharta hai. **Circular doubly linked list** ye har removal O(1) me karti hai.
- Jab player nikalta hai, **sirf uske do padosiyon** ko naya padosi milta hai. Har doosre player ke bilkul wahi do padosi hain jo pehle the.
- "Kya main is round nikalunga?" ka player ka jawab sirf uske apne score aur uske do padosiyon ke scores par nirbhar hai. To jis player ke padosi nahi badle wo pichhli baar jaisa **hi** jawab deta hai.
- Har round ko kam se kam ek player hatana hai, warna game rukta hai. To zyada se zyada `n` rounds hain, aur sach me lagbhag `n` ho sakte hain.

### Circle banana

Player `p` ke daayen `p + 1` aur baayen `p - 1` hai, sivaay wahan jahan numbering ghoomti hai: player `n` ke daayen player 1 hai, aur player 1 ke baayen player `n`. Do formulas sab sambhaal lete hain:

```python
nxt[p] = p % n + 1
prv[p] = (p - 2) % n + 1
```

C, C++, Java aur JavaScript me negative number ka `%` negative rehta hai, to wo versions `(p - 2 + n) % n + 1` likhte hain. `n = 1` aur `n = 2` ke liye bhi arrays bante hain, par loop `while alive >= 3` kabhi shuru nahi hota, to har jawab 0 rehta hai.

### Brute force

Sabse seedha idea niyam ko shabd-dar-shabd simulate karta hai: circle me bache players ko seat ke kram me ek array me rakho. Har round unme se har ek ko array me uske padosiyon se jaancho, phir losers ke bina array dobara banao.

```python
while len(alive) >= 3:
    k = len(alive)
    losers = [alive[i] for i in range(k)
              if s[alive[i]] < s[alive[i - 1]] and s[alive[i]] < s[alive[(i + 1) % k]]]
    if not losers:
        break
    # mark the losers with this round number, then rebuild alive without them
```

Ye sahi hai, aur "ek saath" ise muft me sahi milta hai, kyunki ye kuch badalne se pehle saare losers tay karta hai. Dikkat rounds ki ginti hai. Circle `n, 1, 2, 3, ..., n - 1` lo: har round sirf abhi ka sabse chhota player nikalta hai (wo bade player aur agle number ke beech baitha hai), to `n - 2` rounds hain, aur har ek har player jaanchta hai. `n = 10^5` ke liye ye lagbhag `n² / 2 = 5 · 10^9` checks hain.

### Optimal

Sudhaar padosiyon wale observation se aata hai. Round 1 me har player jaancha jaata hai. Uske baad player apna jawab tabhi badal sakta hai jab uska koi padosi badla ho, aur ye sirf abhi nikle player ke bagal me hota hai. To:

- Ek **candidate list** rakho. Round 1 ke candidates saare players hain.
- Har round sirf candidates jaancho, jo nikal chuke unhe aur jo is round pehle jaanche ja chuke unhe chhod kar (ek player dono taraf se do baar candidate ho sakta hai).
- Is round ke losers **pehle** ikattha karo. Phir sabko hatao.
- Agle round ke candidates is round ke losers ke **purane padosi** hain.
- Jab 3 se kam players bachein, ya kisi round me koi loser na ho, ruko.

Losers ko sab tay karne ke baad ek-ek karke hatana surakshit kyun hai? Kyunki do losers kabhi padosi nahi hote. Jab hum loser `p` ko unlink karte hain, uske `prv[p]` aur `nxt[p]` wo players hain jo rehte hain, to `p` ko unlink karna sirf unke arrows badalta hai, kabhi doosre loser ke nahi. Unlinks ek doosre me dakhal nahi dete.

> **Note:** Jo padosi hum candidates ki tarah jodte hain wo loser ke `prv[p]` aur `nxt[p]` se **use unlink karte waqt** padhe jaate hain. Uske padosi losers nahi hain, to theek wahi players hain jinka padosi abhi badla.

Ye raha Python me round ka dil:

```python
losers = []
for p in cand:
    if gone[p] or seen[p] == rnd:
        continue
    seen[p] = rnd
    if score[p] < score[prv[p]] and score[p] < score[nxt[p]]:
        losers.append(p)
cand = []
for p in losers:
    gone[p] = rnd
    left, right = prv[p], nxt[p]
    nxt[left] = right
    prv[right] = left
    alive -= 1
    cand.append(left)
    cand.append(right)
```

Candidate list ek saadi list hai, aur usme ek hi player do baar ho sakta hai, ya aisa player jo pichhle round me nikal chuka. Dono cases chhodna sasta hai, to set ya pehle se dohraav hatane ki zaroorat nahi. Ise simple rakhna ise tez bhi rakhta hai: list me jodna O(1) hai, aur saari candidate lists ki kul lambai zyada se zyada `2n` hai.

`seen[p] == rnd` mark ek player ko ek round me do baar jaanchne se rokta hai. Iske bina, jo player dono taraf se candidate hai aur haarta hai wo losers me do baar judta aur do baar unlink hota, aur doosra unlink circle tod deta.

Chalo pehla sample haath se chalate hain. Seats `1` se `9`, scores `6 2 5 3 4 8 1 7 9`.

```text
round 1, candidates: 1..9
  player 2 (2): neighbours 6 and 5  -> leaves
  player 4 (3): neighbours 5 and 4  -> leaves
  player 7 (1): neighbours 8 and 7  -> leaves
  circle now: 1(6) 3(5) 5(4) 6(8) 8(7) 9(9)
round 2, candidates: 1, 3, 3, 5, 6, 8
  player 1 (6): neighbours 9 and 5  -> stays
  player 3 (5): neighbours 6 and 4  -> stays
  player 5 (4): neighbours 5 and 8  -> leaves
  player 6 (8): neighbours 4 and 7  -> stays
  player 8 (7): neighbours 8 and 9  -> leaves
  circle now: 1(6) 3(5) 6(8) 9(9)
round 3, candidates: 3, 6, 6, 9
  player 3 (5): neighbours 6 and 8  -> leaves
  player 6 (8), player 9 (9)        -> stay
  circle now: 1(6) 6(8) 9(9)
round 4, candidates: 1, 6
  player 1 (6): neighbours 9 and 8  -> leaves
  circle now: 6(8) 9(9), only 2 players: stop
```

Round 2 dekho: player 3 do baar candidate hai (wo player 2 aur player 4 dono ke bagal me tha), aur `seen` mark use ek baar jaanchta hai. Round 4 dekho: player 1 ka baayan padosi player 9 hai, circle ke jod ke paar. Jawab `4 1 3 1 2 0 1 2 0` hain, expected jaise hi.

Ab doosra sample, chaar chhote circles:

```text
5 3          two players: no round                      -> 0 0
4 4 4        nobody strictly lower: stop                 -> 0 0 0
3 1 2 5      round 1: player 2; round 2: player 3        -> 0 1 2 0
3 1 3 1 3    round 1: players 2 and 4; then all equal    -> 0 1 0 1 0
```

Aakhri circle me players 2 aur 4 round 1 me saath nikalte hain, aur circle `3 3 3` me koi strict minimum nahi.

### Sabse bura case, trace kiya hua

Chalo candidate idea ko us circle par dekhte hain jo brute force ko maar deta hai: `7 1 2 3 4 5 6`.

```text
round  candidates checked        leaver      circle after
1      1 2 3 4 5 6 7             2 (score 1)  7 2 3 4 5 6
2      1, 3                      3 (score 2)  7 3 4 5 6
3      1, 4                      4 (score 3)  7 4 5 6
4      1, 5                      5 (score 4)  7 5 6
5      1, 6                      6 (score 5)  7 6
-      only 2 players left: stop
```

Jawab `0 1 2 3 4 5 0` hai. Har round me theek ek nikalne wala hai, to removals ki chain circle me ek-ek seat chalti hai, aur seat 1 par bada score 7 wo deewar hai jis par har round ka candidate tika hai. Brute force in rounds me 7, 6, 5, 4 aur 3 players jaanchta hai; candidate version round 1 me 7 aur phir har round bas 2 jaanchta hai. `10^5` players par ye lagbhag `5 · 10^9` checks aur lagbhag `3 · 10^5` ka fark hai.

### Ties, trace kiye hue

Barabar scores wahan hain jahan laaparwah comparisons fail hote hain, to chalo edge test `2 2 1 2 2 3` trace karte hain:

```text
round 1, candidates 1..6:   player 3 (score 1, neighbours 2 and 2) leaves
                            everyone else has an equal or smaller neighbour
circle now: 1(2) 2(2) 4(2) 5(2) 6(3)
round 2, candidates 2, 4:   player 2 (2): neighbours 2 and 2  -> stays
                            player 4 (2): neighbours 2 and 2  -> stays
no losers: stop             answer: 0 0 1 0 0 0
```

`<=` ke saath round 2 players 2 aur 4 ko hata deta, aur phir aur. Strict niyam 2s ki line ko ek deewar bana deta hai jisse koi nahi nikalta.

### Kul kaam O(n) kyun hai

Checks gino. Round 1 `n` players jaanchta hai. Har baad ka candidate ek removal se juda, aur har removal theek do candidates jodta hai. Kul zyada se zyada `n` removals hain, to saare baad ke rounds mila kar zyada se zyada `2n` candidates. Har candidate jaanchna O(1) hai, aur har removal unlink karna O(1). To poora game `O(n)` hai, kitne bhi rounds hon.

Ise dekhne ka ek aur tareeka tokens hai. Shuru me har player ko ek token do: wo round 1 me uske check ka kharcha deta hai. Jab bhi koi player nikalta hai, wo apne do padosiyon ko ek-ek token deta hai: wo agle round me unke checks ka kharcha deta hai. Har check ek token se chukta hai, har token shuruaat se ya removal se aata hai, aur zyada se zyada `n + 2n` tokens hain. Rounds kaise bhi chalein, kul isse upar nahi ja sakta.

Ye pattern yaad rakhne layak hai: **jab badlaav sirf padosiyon ko chhoota hai, to sirf padosiyon ko dobara jaancho.** Rounds ki ginti maayne rakhna band kar deti hai; sirf badlaavon ki ginti maayne rakhti hai.

### Wo niyam jo sach rehne chahiye

Har round ki shuruaat me teen baatein sach hain, aur chhote cases par inhe jaanchna debug karne ka achha tareeka hai:

1. `gone[p] = 0` wale players ek circle banate hain: unme se kisi se bhi `nxt` follow karna sab par ek baar jaata hai aur wapas aata hai, aur `prv` bilkul ulta hai.
2. `alive` aise players ki ginti ke barabar hai.
3. Har wo player jo is round nikal sakta hai candidate list me hai. (Doosre bhi ho sakte hain; wo nuksaan nahi karte.)

Baat 1 isliye sach hai ki har unlink loser ke do padosiyon ko jodta hai, aur losers kabhi padosi nahi hote. Baat 3 padosiyon wala observation hai: list ke bahar ke player ke wahi padosi hain jo pichhli baar jaanche jaane par the, jab wo nahi nikla.

### Sabse chhote players ka heap kyun nahi?

"Chhote wale hatao" ke liye ek natural idea priority queue hai: hamesha sabse chhote bache player ko dekho. Par yahan niyam "sabse chhota player nikalta hai" nahi; ye hai "har **local** minimum nikalta hai, saath me". Score 50 wala player round 1 me nikal sakta hai agar dono padosiyon ke zyada hain, jabki score 2 wala rehta hai kyunki ek padosi ke 1 hai. Heap galat sawaal ka jawab deta hai aur upar se har step `O(log n)` leta hai. Padosiyon wali list theek wahi sawaal ka jawab deti hai jo niyam poochhta hai.

### Galat mod

Ek galat mod jo dekhna chahiye: "loser milte hi use hata do".

```python
for p in range(1, n + 1):
    if not gone[p] and s[p] < s[prv[p]] and s[p] < s[nxt[p]]:
        gone[p] = rnd
        nxt[prv[p]] = nxt[p]
        prv[nxt[p]] = prv[p]
```

Ye do rounds ko ek me mila deta hai. `3 1 2 5` par loop player 2 hatata hai, aur phir, abhi bhi round 1 me, player 3 ko uske **naye** baayen padosi (score 3) se jaanchta hai aur use bhi hata deta hai. Jawab `0 1 1 0` galat hai; sahi `0 1 2 0` hai. **Seekh: jab niyam kahe "ek saath", to pehle sab tay karo, phir sab badlo.**

Doosra galat mod `<` ki jagah `<=` hai. `4 4 4` par teeno players round 1 me losers gine jaate, jabki niyam teeno ko rakhta hai. **Seekh: "strictly kam" ka matlab `<` hai; tulna ke shabd dhyaan se padho.**

Teesra "kam se kam 3 players" niyam bhoolta hai. Do players bachne par har ek doosre ka akela padosi hai, dono taraf. Kam wala "dono padosiyon se kam" hai aur nikal jaata. Pehle sample par player 6 (score 8, score 9 wale player 9 ke bagal me) round 5 me nikal jaata. **Seekh: rukne ka niyam game ka hissa hai; har round se pehle use jaancho.**

Chautha har round poora scan hai: sahi jawab, par `n, 1, 2, ..., n - 1` jaise circles par `O(n²)` time.

Paanchvi galti baareek hai: seats ko **line** maan lena, taaki player 1 aur player `n` padosi na hon. Edge test `1 5 6 7 8` par player 1 (score 1) player 5 (score 8) ke bagal me baitha hai; circle me wo round 1 me nikalta hai, jabki line wala version use kabhi player 5 se nahi milata.

### Tests har galti ko kaise pakadte hain

Anti tests `n, 1, 2, ..., n - 1` (ghumaaye hue) jaise circles aur "valley" circles hain jo girte aur phir uthte hain; dono me hazaaron rounds hain jinme har ek me ek ya do nikalte hain, to har round ka poora scan time se bahar jaata hai. Haath se bane chhote circles "ek saath" (`3 1 2 5`), ties (`4 4 4`, aur barabar scores ki lines), 3-player niyam (`5 1 4`), aur seat `n` aur seat 1 ka jod jaanchte hain. Chhote scores wale random circles me bahut ties hain, aur ek input me bahut se chhote circles jaanchte hain ki har circle naye sire se shuru ho.

### Apna solution jaanchna

Pehle brute force likho; wo chhota hai aur galat karna mushkil, kyunki wo kuch chhoone se pehle saare losers tay karta hai. Phir tez version ko usse hazaaron random circles par milao, `n` 1 se 8 aur scores 1 se 4 ke saath. Chhote scores maayne rakhte hain: wo ties banate hain, jahan `<=` bugs chhupte hain. Upar ka har galat mod pehle sau random cases me dikh jaata hai.

### Ek input me bahut se circles

Input me `10^4` tak circles hain, kul zyada se zyada `10^5` players ke saath. Har circle alag game hai, to function uske liye naye arrays banata hai aur uske jawab lautata hai; circles ke beech kuch share nahi hota. Kul size seemit hai, to naye arrays banana kul `O(Σ n)` leta hai. Bachne layak ek hi cheez har circle ke liye **maximum** size, `10^5`, ke arrays banana hai: `10^4` chhote circles ke saath ye memory saaf karne ke `10^9` steps hote.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya circle band hai: `nxt[n] = 1` aur `prv[1] = n`? Haan.
- Kya tulna strict hai, `<`, dono taraf? Haan.
- Kya round ke saare losers kisi ke hatne se **pehle** mil jaate hain? Haan: do alag loops.
- Kya hum nikal chuke players aur is round jaanche ja chuke players chhodte hain? Haan: `gone[p]` aur `seen[p] == rnd`.
- Kya round tabhi shuru hota hai jab kam se kam 3 players bache hon? Haan: `while alive >= 3`.
- Kya game tab rukta hai jab round me koi loser na ho? Haan: agli candidate list khaali hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha. C aur Java versions candidates ko `2n + 2` size ke saade array me rakhte hain, jo hamesha kaafi hai: round 1 `n` jagah leta hai, aur har baad ka round pichhle round ke har removal ke zyada se zyada do.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ek player ka nikalna hai, jiske do padosi ek doosre se jud kar agle round ke candidates bante hain.

[[visual:carrom-dry-run]]

### Time complexity kya hai?

Circle banana `O(n)` hai. Poore game me zyada se zyada `n + 2n` checks aur zyada se zyada `n` removals hain, har ek O(1). Time complexity har circle `O(n)` hai, poore input ke liye `O(Σ n)`: lagbhag `3 · 10^5` saade steps, sabse bure circles par poore scan ke lagbhag `5 · 10^9` ke muqable. Samay me tez version C++ me kuch milliseconds aur Python me second ka ek hissa leta hai; poora scan C++ me bhi kai seconds leta hai.

### Space complexity kya hai?

Arrays `nxt`, `prv`, `gone`, `seen` aur candidate list: `O(n)`. Ek round ki loser list zyada se zyada aadhe players hai, to wo bhi `O(n)` me aati hai.

### Dilchasp observations

- Player ka jawab sirf uske paas ke players tay karte hain, phir bhi ek chhota score aisi chain shuru kar sakta hai jo poore circle me chalti hai, har round ek player.
- `seen` mark round number ko apni muhar ki tarah use karta hai, to use rounds ke beech kabhi saaf nahi karna padta.
- Sabse bade score wala player kabhi nahi nikalta: koi padosi usse bada nahi ho sakta. Aur game hamesha kam se kam 2 players ke saath khatam hota hai, jab tak `n` 1 na ho.
- Wahi "sirf padosi badalte hain" idea lines aur circles par bahut se simulations hal karta hai: padosi se chhote elements hatana, barabar padosiyon ko milana, aur bhi.

### Aam galtiyan

- Scan ke dauraan losers hatana, taaki usi round ke baad ke players naye padosi dekhein.
- `<=` use karna, taaki barabar scores nikal jaayein.
- Sirf 2 players bachne par round khelna.
- Seats ko line maan lena, taaki player 1 aur player `n` padosi na hon.
- `while alive >= 3` loop chalana par koi loser na hone par na rukna: teen barabar scores bachne par loop hamesha chalta rehta hai.
- Har round har player dobara scan karna: sahi, par `O(n²)`.
- Candidates me aane par pehle nikal chuke players ko chhodna bhoolna.
- Ek circle ke arrays agle circle ke liye bina reset kiye dobara use karna, taaki `gone` ya `seen` aage chala jaaye.
- Rounds ko seat number ki jagah players ke nikalne ke kram me print karna.

### Edge cases jo hamare tests jaanchte hain

Ek aur do players, ek nikalne wale ke saath teen players, seat 1 par sabse kam player (seat `n` ke bagal me), ek saath nikalte teen players, sabse kam player ke aas-paas ties, ghat-te aur badhte seats, do bachne tak har round ek player, bahut se chhote circles, aur lagbhag `n` rounds wale `10^5` players ke circles.

### Interview follow-ups

- "Players circle me nahi, line me baithe hain." Infinity score wale HEAD aur TAIL sentinels use karo, taaki sire wale players apni khuli taraf infinity se milein; aur kuch nahi badalta.
- "**Kam se kam ek** padosi se kam players hatao." Tab do padosi dono haar sakte hain, aur hatane wale step ko losers ki lines sambhaalni hongi; candidate idea phir bhi chalta hai.
- "Har round ke andar players kis kram me nikle wo print karo." Likhne se pehle har round ke losers ko seat number se sort karo.
- "Kaun sa player aakhir me nikalta hai?" Kisi ko hatane wala aakhri round aur usme hate players track karo; us round ke andar ties seat number se tootte hain.
- "Sirf rounds ki ginti batao." Wahi simulation; un rounds ko gino jinhone kisi ko hataya.
- "Rounds ke beech players circle me jud bhi sakte hain." Pakde hue node ke bagal me node daalna O(1) hai; naya player aur uske do padosi agle round ke candidates bante hain.
- "Alag niyam use karo: player tab nikalta hai jab uske padosiyon ke scores ka jod uske apne ke do guna se zyada ho." Jo bhi niyam sirf player aur uske do padosiyon ko dekhta hai wo usi candidate list ke saath chalta hai; agar aisa niyam do padosiyon ko saath haarne deta hai, to losers ki har line ko ek block ki tarah unlink karo.

**Reflection: jab removal sirf hataye gaye ke padosiyon ko badalta hai, to un logon ki list rakho jo badal sakte hain aur sirf unhe dobara jaancho; aur jab niyam kahe "ek saath", to kuch bhi badalne se pehle sab tay karo.**
