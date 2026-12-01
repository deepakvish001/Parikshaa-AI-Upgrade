## Samasya

**`n` plates ka stack shelf `src` se shelf `dst` par le jao, ek baar me ek upar wali plate, kabhi badi plate chhoti ke upar nahi, teesri shelf ko helper bana kar. Moves ki ginti print karo aur phir har move.**

```text
Input      Output
1          7
3 A C      plate 1: A -> C
           plate 2: A -> B
           plate 1: C -> B
           plate 3: A -> C
           plate 1: B -> A
           plate 2: B -> C
           plate 1: A -> C
```

Teen plates `A` se `C` jaati hain. Do chhoti plates pehle `B` par jagah banati hain, badi plate paar jaati hai, aur do chhoti plates uske peeche aati hain. Ye 3 + 1 + 3 = 7 moves hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai: "kya jawab ek hi hai?" Agar kai sabse chhote tareeke hote, to judge ko ek khaas checker chahiye hota. Yahan sirf ek hai, to hume theek wahi print karna hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Teen shelves** hain: `A`, `B`, `C`. Har test me do ke naam aate hain (`src` aur `dst`); **teesri helper hai** `via`.
- Plates ke size `1` se `n` tak hain. Plate `1` **sabse chhoti** hai aur upar hai.
- Ek move **ek upar wali plate** uthakar doosri shelf par rakhta hai.
- Koi plate kabhi **chhoti** plate ke upar nahi baith sakti.
- Hum **pehle ginti** print karte hain, phir moves. Ye zaroori hai: poori list hume use banane ke baad hi pata chalti hai, to moves ko **jama** karna hai, turant print nahi.
- `movePlates` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int movePlates(int n, char src, char dst, char via, string& moves) {
    // base case: one plate
    // recursive case: make room, move plate n, bring the rest back
    // return how many moves were made
}
```

Har line abhi nahi pata. Par ye pata hai ki ye plates ki ginti aur teen shelves ke naam leta hai, `moves` me lines jodta hai, aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab jawab ek akela move hai.
- `n` kitna bada hai? **Zyada se zyada 15.**
- Kya `src` aur `dst` hamesha alag hain? **Haan.**
- Kya helper input me milta hai? **Nahi**, hum use nikaalte hain: wo letter jo na `src` hai na `dst`.
- Kitne tests? **Zyada se zyada 3.**

### Output ke baare me sawaal

- Ek test kitni lines print karta hai? **Ek ginti ki line aur har move ki ek line.**
- Output kitna bada ho sakta hai? `n = 15` ke liye 32767 moves hain, har ek lagbhag 16 characters: kareeb aadha megabyte. Isiliye ek file me kul moves 40000 tak seemit hain.
- Kya moves ki ek se zyada sahi list hai? **Nahi.** Hum neeche ise saabit karenge.

### Niyamon ke baare me sawaal

- Kya koi plate kisi bhi shelf par ruk sakti hai, `src` par dobara bhi? **Haan**, bas wo chhoti plate ke upar na ho.
- Kya do plates ek saath utha sakte hain? **Nahi**, har move me ek upar wali plate.

> **Note:** "Helper diya hai ya nikaalna hai?" jaise chhote sawaal bekaar lagte hain, par yahi `main` ki sabse pehli line tay karte hain. Ek jawab badla to program badal jaata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1, A to C
plate 1: A -> C                      1 move
```

**Kyun ye example?** Ye base case hai. Ek plate ke paas todne ko koi niyam nahi: wo seedhe paar chali jaati hai.

```text
n = 2, A to C (helper B)
plate 1: A -> B
plate 2: A -> C
plate 1: B -> C                      3 moves
```

**Kyun ye example?** Ye sabse chhota case hai jahan niyam "badi kabhi chhoti ke upar nahi" maayne rakhta hai. Plate 2 plate 1 ke neeche hai, to plate 1 ko pehle raaste se hatna hoga, aur `C` ke alawa ek hi khaali jagah hai: helper `B`.

```text
n = 3, A to C (helper B)
plate 1: A -> C
plate 2: A -> B
plate 1: C -> B                      the top 2 plates are now on B
plate 3: A -> C                      the big plate crosses
plate 1: B -> A
plate 2: B -> C
plate 1: A -> C                      the top 2 plates are now on C
                                     7 moves
```

**Kyun ye example?** Ye pehla case hai jahan ek chhota kaam bade kaam ke andar chhupa hai. Pehle teen moves dekho: ye theek "2 plates `A` se `B` le jao" hain. Aakhri teen "2 plates `B` se `C` le jao" hain. Beech me plate 3 ek baar hilti hai.

Haath se chalane aur dry run ke liye hum `n = 3` `A` se `C` lenge: ye pattern ko do baar dikhane jitna bada hai aur dimaag me rakhne jitna chhota.

Kuch observations:

- **Plate `n` kisi pal hilti hai.** Us pal wo `src` ki sabse upar wali honi chahiye (to plates `1` se `n − 1` `src` par nahi hain) aur `dst` par koi chhoti plate nahi honi chahiye (to plates `1` se `n − 1` `dst` par nahi hain). To **saari `n − 1` chhoti plates helper par hain**.
- Chhoti plates ko plate `n` se koi farak nahi padta. Plate `n` un sab se badi hai, to unme se koi bhi uske upar baith sakti hai. Chhoti plates ke liye, sirf plate `n` wali shelf **khaali shelf jitni hi achhi** hai.
- To kaam "`n` plates le jao" ke andar kaam "`n − 1` plates le jao" do baar hai: ek baar helper par aur ek baar helper se `dst` par.

### Brute force

Bahut log pehle **search** sochte hain: har sahi move aazmao, phir uske baad ka har sahi move, aur tab ruko jab saari plates `dst` par hon. Positions par breadth-first search sabse chhoti list dhoondh leta hai. Har plate 3 me se kisi ek shelf par ho sakti hai, to `3^n` positions hain. `n = 6` ke liye ye 729 hain, theek. `n = 15` ke liye lagbhag 14 million positions, har ek me aazmane ko 6 tak moves, aur hume ye bhi yaad rakhna hai ki har position tak kaise pahunche. Ye bahut dheema aur bhaari hai, aur jo dhaancha humne abhi dhoondha use chhupa deta hai.

Ek aasan sahi idea hai recursion ko **explicit stack ke saath haath se** karna. Hum jobs ki ek list rakhte hain. Job ya to "`k` plates `a` se `b` le jao `c` ki madad se" hai ya "plate `k` ko abhi `a` se `b` le jao". Hum ek job nikaalte hain; agar wo bada job hai, to use uske teen hisson se badal dete hain, ulte kram me push karke taaki wo sahi kram me chalein:

```python
stack = [("move", n, src, dst, via)]
while stack:
    job = stack.pop()
    if job[0] == "one":
        record the move of plate job[1]
    else:
        _, k, a, b, c = job
        if k > 0:
            stack.append(("move", k - 1, c, b, a))   # runs last
            stack.append(("one", k, a, b))
            stack.append(("move", k - 1, a, c, b))   # runs first
```

Ye hamara `brute.py` hai. Ye teeno shelves ko asli lists me bhi rakhta hai aur har move ko niyamon se jaanchta hai, to tests ke liye ye achha pehredaar hai. Par dhyaan do: hum recursion se bache nahi. Humne bas call stack khud likh diya. Idea wahi hai; recursion bas language ko hamare liye stack rakhne deta hai.

### Optimal

Chalo **leap of faith** lete hain. Hum saare 7 moves (ya saare 32767) dekhne ki koshish nahi karte. Hum ek hi baat maante hain:

> `movePlates(n − 1, a, b, c)` upar ki `n − 1` plates ko `a` se `b` par `c` ki madad se sahi le jaata hai, aur lautata hai ki usne kitne moves kiye.

Is vaade ke saath, `n` plates le jaana teen lines hai:

1. `movePlates(n − 1, src, via, dst)`: `n − 1` chhoti plates ko helper par khada karo. Is chhote kaam ka helper yahan `dst` hai.
2. Plate `n` ko `src` se `dst` le jao. Wo `src` par akeli hai, aur `dst` khaali hai.
3. `movePlates(n − 1, via, dst, src)`: `n − 1` plates ko helper se plate `n` ke upar laao. Ab `src` helper hai.

- **Base case:** `n == 1`. Plate 1 ko `src` se `dst` le jao. `1` lautao.
- **Recursive case:** upar ke teen kadam. `first + 1 + second` lautao.

```python
def move_plates(n, src, dst, via, moves):
    if n == 1:
        moves.append("plate 1: " + src + " -> " + dst)
        return 1
    first = move_plates(n - 1, src, via, dst, moves)
    moves.append("plate " + str(n) + ": " + src + " -> " + dst)
    second = move_plates(n - 1, via, dst, src, moves)
    return first + 1 + second
```

Chhoti calls par bharosa kyun kar sakte hain? Wahi wajah jo har recursion me hai: har call me `n` 1 se chhota hota hai, to `n − 1` levels ke baad hum `n == 1` par pahunchte hain, jo pakka sahi hai. Agar function `n − 1` ke liye sahi hai, to upar ke teen kadam `n` ke liye sahi hain. Ye induction hai, aur leap of faith bas upar se padha gaya induction hai.

> **Note:** Leap of faith ka matlab "jaancho mat" nahi hai. Iska matlab hai "sirf ek level jaancho": kya base case sahi hai, aur kya combine kadam sahi hai agar chhoti calls sahi hain? Jawab par yakeen karne ke liye calls ko neeche tak follow karne ki zaroorat kabhi nahi.

#### n = 3 ka recursion tree

Chalo 3 plates `A` se `C` ki har call banate hain. Har node call ko `(n, src -> dst, via)` ke roop me aur wo plate jo wo hilati hai, dikhata hai.

```text
                       (3, A -> C, via B)
                       moves plate 3: A -> C
                 /                            \
      (2, A -> B, via C)                (2, B -> C, via A)
      moves plate 2: A -> B             moves plate 2: B -> C
        /            \                    /            \
 (1, A -> C)     (1, C -> B)       (1, B -> A)     (1, A -> C)
 plate 1         plate 1           plate 1         plate 1
```

Moves ko **baayein se daayein us kram me padho jisme calls apna move karti hain**: pehle baayaan bachcha, phir node, phir daayaan bachcha. Isse sample ki theek 7 lines milti hain:

```text
plate 1: A -> C     from (1, A -> C)
plate 2: A -> B     from (2, A -> B)
plate 1: C -> B     from (1, C -> B)
plate 3: A -> C     from (3, A -> C)
plate 1: B -> A     from (1, B -> A)
plate 2: B -> C     from (2, B -> C)
plate 1: A -> C     from (1, A -> C)
```

Ab tree gino. Level 0 me 1 call, level 1 me 2 calls, level 2 me 4 calls. Har call apna **theek ek move** karti hai. To moves ki ginti calls ki ginti ke barabar hai: 1 + 2 + 4 = 7. `n` plates ke liye tree me `n` levels aur `1 + 2 + 4 + ... + 2^(n − 1) = 2^n − 1` calls hain.

#### Stack frames, kadam-kadam

Yahan wahi run hai jaisa call stack use dekhta hai. Har line ek ghatna hai; indentation gehraai hai.

```text
movePlates(3, A, C, B)  calls movePlates(2, A, B, C)
  movePlates(2, A, B, C)  calls movePlates(1, A, C, B)
    movePlates(1, A, C, B)  base: plate 1 A -> C, returns 1
  movePlates(2, A, B, C)  first = 1, plate 2 A -> B, calls movePlates(1, C, B, A)
    movePlates(1, C, B, A)  base: plate 1 C -> B, returns 1
  movePlates(2, A, B, C)  second = 1, returns 1 + 1 + 1 = 3
movePlates(3, A, C, B)  first = 3, plate 3 A -> C, calls movePlates(2, B, C, A)
  movePlates(2, B, C, A)  calls movePlates(1, B, A, C)
    movePlates(1, B, A, C)  base: plate 1 B -> A, returns 1
  movePlates(2, B, C, A)  first = 1, plate 2 B -> C, calls movePlates(1, A, C, B)
    movePlates(1, A, C, B)  base: plate 1 A -> C, returns 1
  movePlates(2, B, C, A)  second = 1, returns 1 + 1 + 1 = 3
movePlates(3, A, C, B)  second = 3, returns 3 + 1 + 3 = 7
```

Sabse gehri jagah par stack par ek saath 3 frames hain. Stack me kabhi `n` se zyada frames nahi hote, chahe tree me `2^n − 1` nodes hon: frame tabhi hat jaata hai jab uski call lautti hai.

#### Ginti, ek equation ke roop me

Maan lo `M(n)` moves ki ginti hai. Teen kadam dete hain

```text
M(1) = 1
M(n) = M(n - 1) + 1 + M(n - 1) = 2 · M(n - 1) + 1
```

To `M(2) = 3`, `M(3) = 7`, `M(4) = 15`, aur aam taur par `M(n) = 2^n − 1`. Jaancho: `M(n) + 1 = 2 · (M(n − 1) + 1)`, to `M(n) + 1` har baar dugna hota hai, 2 se shuru hokar. Function ye ginti lautata hai, par hum `2^n − 1` seedhe bhi print kar sakte the; return value ek muft self-check hai.

#### Koi chhota tareeka kyun nahi, aur tareeka ek hi kyun hai

Humne kaha ki plate `n` us pal hilni chahiye jab saari `n − 1` chhoti plates helper par hon. Us pal se pehle, chhoti plates ko `src` se helper tak jaana pada: kam se kam `M(n − 1)` moves. Plate `n` ke `dst` par pahunchne ke baad, unhe helper se uske upar aana hai: kam se kam `M(n − 1)` aur. Aur plate `n` kam se kam ek baar hilti hai. To kisi bhi hal ko kam se kam `2 · M(n − 1) + 1` moves chahiye, jo theek utne hain jitne hum karte hain. Sabse chhota hal plate `n` ko theek ek baar hilata hai (doosra move chhoti plates ki ek aur poori yatra maangega), aur chhoti plates ki dono yatraayein khud sabse chhoti honi chahiye. Ek level neeche wahi tark lagao, to dono ek hi hain, to poori list ek hi hai. Isiliye judge output ko exactly compare kar sakta hai.

#### Ek galat raasta jo dekhna chahiye

Jab log doosri call yaad se likhte hain, to aksar do arguments ulat dete hain:

```python
second = move_plates(n - 1, via, src, dst, moves)   # wrong
```

Ye symmetric lagta hai aur ginti phir bhi `2^n − 1` aati hai, kyunki ginti ko farak nahi padta ki plates kahan jaati hain. Par ye call chhoti plates ko helper se **wapas `src` par** le jaati hai, `dst` par plate `n` ke upar nahi. `n = 2` `A` se `C` ke liye ye aakhri move `plate 1: B -> A` print karti hai, aur stack do shelves par bant jaata hai. **Seekh: har recursive call ke liye zor se bolo "kahan se, kahan tak, kiski madad se", aur jaancho ki helper wahi ek shelf hai jo dono me se koi nahi.**

Doosra galat raasta ginti me hai: "`n` plates, to `2^n` moves". Tree me `2^n − 1` nodes hain, `2^n` nahi. Do ki power me off-by-one karna aasan hai aur `n = 1` se pakadna bhi aasan: ek plate ek move hai, do nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `n == 1` ko ek move se sambhalta hai aur `1` lautata hai? Haan.
- Pehli call me kya target **helper** hai aur helper **target**? Haan: `(n − 1, src, via, dst)`.
- Doosri call me kya source **helper** hai aur helper `src`? Haan: `(n − 1, via, dst, src)`.
- Kya hum **is call** ka plate number (`n`) print karte hain, test ka `n` nahi? Haan.
- Kya ginti moves se **pehle** print hoti hai? Haan: hum moves ko pehle ek list, string ya `StringBuilder` me jama karte hain.
- Kya helper sahi nikalta hai? C++, Java aur C me: `'A' + 'B' + 'C' − src − dst`. Python aur JavaScript me: `"ABC"` se `src` aur `dst` hata do.
- Kya gehraai surakshit hai? Zyada se zyada 15 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain, 3 plates `A` se `C`. Frames dikhate hain ki base cases plate 1 hilate hain, beech ki lines badi plates hilati hain, aur ginti 1, 3 aur 7 ban kar wapas upar aati hai.

[[visual:shelf-dry-run]]

### Time complexity kya hai?

Recursion tree me `2^n − 1` calls hain, aur har call apne do bachchon ke alawa constant kaam karti hai: ek comparison, ek move likhna. Time = calls × har call ka kaam = har test ke liye `O(2^n)`. Time complexity isse behtar nahi ho sakti, kyunki output me khud `2^n − 1` lines hain. Ek file me 40000 moves ki seema poore run ko bahut chhota rakhti hai.

### Space complexity kya hai?

Do hisse. Call stack me zyada se zyada `n` frames hote hain, to recursion ke liye `O(n)`. Moves ki list me `2^n − 1` lines hain, to us output ke liye `O(2^n)` jo ginti print karne se pehle rakhna padta hai. Agar ginti moves ke baad print hoti, to hum har move turant print karke sirf `O(n)` rakh sakte the.

### Dilchasp observations

- Yahan **calls moves ke barabar** hain, kyunki har call theek ek plate hilati hai. Isiliye ginne ka sabse achha tareeka tree hai.
- Plate 1 har doosre move me hilti hai: wo `2^(n − 1)` baar hilti hai. Plate `k` `2^(n − k)` baar hilti hai. Plate `n` ek baar.
- Odd `n` ke liye sabse pehla move plate 1 ko **target** par bhejta hai; even `n` ke liye **helper** par. Samples me jaanch sakte ho: `n = 3` `A -> C` se shuru hota hai, `n = 2` `C -> A` (helper) se.
- Har nayi plate ke saath output dugna hota hai. 15 plates ko pehle hi 32767 lines chahiye. Yahi farak hai us recursion me jo **ek** call karta hai (gehraai badhti hai, tree ek raasta rehta hai) aur jo **do** calls karta hai (tree har level par dugna hota hai).

### Aam galtiyan

- Doosri call me helper aur target ulat dena.
- `2^n − 1` ki jagah `2^n` print karna.
- Har move me plate number ke roop me test ka `n` print karna.
- Ginti se pehle moves print karna.
- Helper ko `B` hard-code karna, jo sirf `A` se `C` aur `C` se `A` ke liye chalta hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (ek move), har helper ke saath `n = 2`, saare chhe `src`/`dst` jode, even aur odd `n` (alag pehle moves), `C` ke alawa targets, 32767 moves ke saath `n = 15`, aur ek file me teen tests jo 40000 moves ki seema ke kareeb hain.

### Interview follow-ups

- "Sirf ginti print karo." Tab ye `2^n − 1` hai, recursion ki zaroorat nahi, aur `n` bada ho sakta hai (64-bit numbers ya big integers lo).
- "Move number `k` kaunsa hai?" Tree me neeche chalo: agar `k` current range ka beech hai to wo plate `n` hai; warna baayein ya daayein jao. Ye sab list kiye bina `O(n)` hai.
- "Bina recursion ke karo." Brute force wala explicit stack lo, ya wo jaana-maana pattern ki plate 1 shelves par ek tay chakkar me ghoomti hai.

**Reflection naye idea ko purane se jodta hai: jo recursion khud ko ek baar bulata hai wo ek raasta hai, jaise pichhle chapters ka countdown aur gcd; jo recursion khud ko do baar bulata hai wo ek tree hai, aur wo tree banana hi uski calls aur uska kaam ginne ka tareeka hai.**
