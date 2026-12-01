## Samasya

**Coaches `1, 2, …, n` order me aate hain. Departure line tak pahunchne ke liye har ek ko dead-end siding (ek stack) se guzarna hai. Wo moves `I` (siding ke andar) aur `O` (usse bahar) print karo jo coaches ko order `p` me bhejein, ya `NO`.**

```text
Input      Output
2          IIOOIO
3          NO
2 1 3
3
3 1 2
```

`2 1 3` ke liye: 1 aur 2 andar jaate hain, 2 bahar aata hai, 1 bahar aata hai, phir 3 andar aur bahar jaata hai. `3 1 2` ke liye: 3 ke jaane ke baad coach 2 coach 1 ke aage hai, to 1 kabhi agla nahi ja sakta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan: "kya koi coach siding chhod sakta hai?" (nahi), "kya coach siding se main line par wapas ja sakta hai?" (nahi), aur "agar kai tareeke hon, to kaunsa print karun?" (hamesha ek hi tareeka hota hai, aur hum dekhenge kyun).

Chalo statement ko uske **key hisson** me todte hain:

- Coaches **tay order** `1, 2, …, n` me aate hain. Hum use badal nahi sakte.
- Siding ek **stack** hai: sirf khule end wala coach bahar aa sakta hai, aur wo wahi hai jo sabse baad me andar gaya.
- Har coach **ek baar andar** aur **ek baar bahar** jaata hai, to poore jawab me theek `2n` letters hain.
- Departure line ko coaches **theek** order `p` me milne chahiye.
- Kuch orders **namumkin** hain. Tab hum `NO` print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
string sidingMoves(int n, const vector<int>& p) {
    // simulate the siding with a stack
    // return the moves, or "NO"
}
```

### Input ke baare me sawaal

- Kya `p` hamesha `1 … n` ka permutation hai? **Haan.**
- Kya `n` 1 ho sakta hai? **Haan.** Jawab `IO` hai.
- `n` kitna bada hai? `10^5` tak, aur saare orders milkar zyada se zyada `10^5` coaches.

### Output ke baare me sawaal

- Jawab kitna lamba hai? **Theek `2n` letters**, ya shabd `NO`.
- Kya jawab `O` se shuru ho sakta hai? **Nahi.** Siding khaali shuru hoti hai.
- Kya jawab unique hai? **Haan.** Hum neeche saabit karte hain.

### Siding ki tasveer

Teeno tracks ko bagal-bagal banana madad karta hai. Daayen, main line un coaches ko rakhti hai jo abhi nahi aaye, agla junction ke sabse paas. Beech me, siding andar gaye coaches rakhti hai, band end baayen. Baayen, departure line jaane wale coaches ko us order me jama karti hai jisme wo gaye. `I` daayen track ke aage wale coach ko beech me le jaata hai; `O` beech ke khule end wale coach ko baayen le jaata hai. Har pal har coach teen me se theek ek track par hai, aur daayen aur baayen ke coaches kabhi apna order nahi badalte. Sirf beech ka track unme se kuch ko **ulta** kar sakta hai, aur wo bhi sirf LIFO tareeke se.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
p = 1 2 3 4 5   ->  IOIOIOIOIO
```

**Kyun ye example?** Khud aane ka order. Har coach andar jaata hai aur seedha bahar aata hai. Siding kabhi ek se zyada coach nahi rakhti.

```text
p = 4 3 2 1     ->  IIIIOOOO
```

**Kyun ye example?** Ulta order. Sab andar jaate hain, phir sab bahar aate hain. Ye siding ki sabse zyada gehrai hai, aur ye dikhata hai ki kai coaches beech me naya coach aaye bina **ek ke baad ek** ja sakte hain.

```text
p = 3 1 2       ->  NO
```

**Kyun ye example?** Sabse chhota namumkin order. Coach 3 ko pehle jaana hai, to 1 aur 2 pehle se andar hone chahiye, 2 khule end ke zyada paas. 3 ke jaane ke baad coach 2 coach 1 ko rokta hai.

Haath se chalane ke liye hum pehla sample lenge: ek mumkin order aur ek namumkin.

Kuch observations:

- Jab coach `p_1` jaata hai, usse chhote number ka har coach aa chuka hota hai, aur jo abhi nahi gaye wo siding ke **andar** hain.
- Siding ke andar coaches band end se khule end tak **aane ke order** me hain: baad me aaya coach hamesha khule end ke zyada paas baithta hai.
- To har pal sawaal bas ye hai: kya **agla** jaane wala coach abhi khule end par hai? Agar haan, to kya use abhi jaana chahiye?

### Brute force

Moves ka har mumkin sequence aazmao. Har step par zyada se zyada do chunaav hain: agla coach andar lao (agar koi bacha ho), ya khule end wala coach bahar bhejo (sirf agar wo `p` ka agla ho). In chunaavon par depth-first search ya to aisa sequence dhoondhta hai jo saare coaches bahar bheje, ya saabit karta hai ki koi nahi hai.

```python
def go(nxt, st, left, moves):
    if left == n:
        found.append("".join(moves))
        return
    if nxt <= n:            # try I
        ...
    if st and st[-1] == p[left]:   # try O
        ...
```

Ye sahi hai, aur chhote tests par tez jawab ko jaanchne ka yahi tareeka hai. Par sequences ki ginti `n` ke saath exponentially badh sakti hai, aur `n = 10^5` par ye kabhi khatam nahi hoga.

### Optimal

Khoj ka ek raaz hai: **do me se ek chunaav kabhi sahi nahi hota**. Us pal ko dekho jab khule end wala coach theek wahi hai jise agla jaana hai.

- Agar hum use abhi **bahar** bhejte hain, hum sahi raaste par hain.
- Agar hum uski jagah ek aur coach **andar** laate hain, wo coach agle jaane wale ke upar baith jaata hai. Intezaar karne wala coach tab tak nahi ja sakta jab tak naya na jaaye, par naye ko `p` me **baad** me jaana hai. To order hamesha ke liye toot gaya.

To jab bhi top agla jaane wala coach hai, use abhi **jaana hi hai**. Aur jab nahi hai, to akela mumkin move agla coach andar laana hai. Har move majboori se tay hai. Isse ek seedha greedy milta hai:

1. `i = 1, 2, …, n` ke liye: coach `i` push karo (`I` likho).
2. Har push ke baad, **jab tak** siding khaali nahi aur uska top `p[j]` hai (agla jaane wala coach): use pop karo (`O` likho) aur `j` aage badhao.
3. End me, agar siding **khaali** hai, har coach order me gaya: moves print karo. Warna `NO` print karo.

```python
def siding_moves(n, p):
    st = []
    moves = []
    j = 0
    for i in range(1, n + 1):
        st.append(i)
        moves.append("I")
        while st and st[-1] == p[j]:
            st.pop()
            moves.append("O")
            j += 1
    if st:
        return None
    return "".join(moves)
```

Chalo majboori wale move ko jaan-boojh kar fail hote dekhein. `p = 2 1 3` lo. `I I` ke baad coach 2 khule end par hai aur use agla jaana hai. Maan lo hum uski jagah coach 3 andar laate hain:

```text
siding [1, 2, 3]   next to leave: 2
```

Ab coach 3 coach 2 ke aage hai. Coach 3 sirf coaches 2 aur 1 ke baad ja sakta hai, par wo coach 2 ko rokta hai. Aage hum kuch bhi karein, coach 2 coach 3 se pehle bahar nahi aa sakta, to order `2 1 3` haath se gaya. Intezaar karna galti thi; turant jaana hi akela surakshit move tha, yahan aur aise har case me.

Kyunki har move majboori se tha, hum jo moves print karte hain wahi **akele** sahi moves hain. Isiliye jawab unique hai.

Chalo pehla sample haath se chalate hain. Siding band end se khule end tak banayi hai.

```text
p = 2 1 3
i=1  push 1  siding [1]      top 1, next to leave 2: no
i=2  push 2  siding [1, 2]   top 2 == 2: out, j=1
             siding [1]      top 1 == 1: out, j=2
             siding []
i=3  push 3  siding [3]      top 3 == 3: out, j=3
end  siding empty            moves IIOOIO
```

```text
p = 3 1 2
i=1  push 1  siding [1]          next to leave 3: no
i=2  push 2  siding [1, 2]       no
i=3  push 3  siding [1, 2, 3]    top 3 == 3: out, j=1
             siding [1, 2]       top 2, next to leave 1: no
end  siding not empty            NO
```

Pehle run me `while` maayne rakhta hai: coach 2 ke jaane ke baad coach 1 khule end par hai aur wahi agla bhi hai, to wo turant jaata hai, coach 3 ke aane se pehle.

Ab doosra sample, `3 2 4 5 1`:

```text
i=1 push   [1]
i=2 push   [1, 2]
i=3 push   [1, 2, 3]    out 3, out 2     [1]
i=4 push   [1, 4]       out 4            [1]
i=5 push   [1, 5]       out 5, out 1     []
moves IIIOOIOIOO
```

Coach 1 poore samay band end par intezaar karta hai, aur sabse aakhir me jaata hai. Siding ek purane coach ko lambe samay tak rakh sakti hai, jab tak kisi ko uske paar na jaana ho.

#### "End me khaali" hi poora test kyun hai

Agar order mumkin hai, to majboori wale moves use banate hain, aur har coach jaata hai, to siding khaali khatam hoti hai. Agar saare `n` coaches aane ke baad siding khaali nahi, to khule end wala coach agla jaane wala nahi, andar laane ko koi coach nahi bacha, aur koi move mumkin hi nahi. To order poora nahi ho sakta. **End me khaali** matlab mumkin; **khaali nahi** matlab namumkin. Aur kuch jaanchna nahi.

> **Note:** Ye bracket matching wala hi final check hai: string tabhi balanced hai jab end me stack khaali ho. Dono samasyaon me ise bhoolna "kuch cheezein kabhi match nahi hui" ko galat "haan" bana deta hai.

#### Ek lamba namumkin order, trace kiya hua

`p = 2 4 1 3` lo.

```text
i=1 push   [1]
i=2 push   [1, 2]     out 2             [1]      next to leave: 4
i=3 push   [1, 3]                                next: 4
i=4 push   [1, 3, 4]  out 4             [1, 3]   next to leave: 1
end        [1, 3] is not empty                   NO
```

Coach 1 ko coach 4 ke theek baad jaana tha, par coach 4 ko aane dene ke liye coach 3 uske upar andar ja chuka tha. Yahan teen coaches `1 < 3 < 4` ko `4, 1, 3` me jaana hai: ye lambe order ke andar chhupa `3 1 2` ka pattern hai.

### Galat mod jo dekhne layak hain

**`while` ki jagah `if`.** "Har coach ke andar jaane ke baad ek baar check karo ki top ja sakta hai ya nahi." Tab `4 3 2 1` me coach 4 ke andar jaakar nikalne ke baad coaches 3, 2 aur 1 sab taiyaar hain, par sirf ek check hua. Aur koi andar nahi aata jo aur checks chalaaye, aur program mumkin order ko `NO` kehta hai. **Seekh: ek push pops ki poori chain khol sakta hai. Jab tak ho sake pop karte raho.**

**Final check nahi.** Loop sahi hai, par program jama kiye moves print kar deta hai jab siding abhi bhi bhari hai. `3 1 2` ke liye wo `IIIO` print karta hai, jo `2n` letters bhi nahi. **Seekh: simulation ko jaanchna chahiye ki wo lakshya tak pahuncha, sirf ye nahi ki input khatam ho gaya.**

**Khaali siding ka top dekhna.** Java me `while (st.peek() == p[j])` bematlab lagta hai. Par jab siding ka aakhri coach jaata hai, `peek()` `null` lautata hai, aur `null` ko `int` se milana use unbox karta hai aur `NullPointerException` phenkta hai. C++ me khaali `vector` par `back()` undefined behaviour hai. **Seekh: top par har nazar se pehle `empty()` test karo, loop condition ke andar bhi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum har coach `1 … n` theek ek baar push karte hain? Haan.
- Kya pop ek **while** loop hai, pehle **empty check** ke saath? Haan.
- Kya `j` kabhi `n` ke paar nahi jaata? Haan: hum tabhi pop karte hain jab `p[j]` top se mile, aur sirf `n` pops hain.
- Kya hum `NO` theek tab print karte hain jab end me siding **khaali nahi**? Haan.
- Kya jawab `2n` letters hai jab wo `NO` nahi? Haan.

C aur Java me siding index ke saath ek saadha `int` array hai, aur moves ek `char` buffer ya `StringBuilder` me likhe jaate hain. Python aur JavaScript me hum letters ek list me jama karte hain aur end me ek baar join karte hain, jo string me letter-letter jodne se bahut tez hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye saabit karne me tha ki har move majboori hai. Ek baar wo saboot saaf ho, to code bas loop ki shakl me likha saboot hai: push, jab tak top agla hai pop, aur jaancho ki kuch nahi bacha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: coaches ek-ek karke andar jaate hain, agle bante hi nikal jaate hain, aur doosra order atak jaata hai.

[[visual:siding-dry-run]]

### Time complexity kya hai?

Har coach ek baar push aur zyada se zyada ek baar pop hota hai, to saare `while` loops milkar zyada se zyada `n` baar chalte hain. Ek order `O(n)` leta hai, aur kul Time complexity `O(N)` hai, jahan `N ≤ 10^5` saare `n` ka total hai.

### Space complexity kya hai?

Siding zyada se zyada `n` coaches rakhti hai, aur jawab me `2n` letters hain. To `O(n)`.

### Dilchasp observations

- Namumkin orders theek wahi hain jinke andar `3 1 2` ka pattern hai: teen coaches `a < b < c` jinhe order `c, a, b` me jaana hai. Coach `c` tab jaata hai jab `a` aur `b` andar hain aur `b` `a` ke aage hai.
- `n` coaches ke liye mumkin orders ki ginti ek Catalan number hai: `n = 1 … 5` ke liye 1, 2, 5, 14, 42. `n!` orders me se `n` badhne par bahut kam mumkin hain, isiliye bade size ke random orders lagbhag hamesha `NO` hote hain.
- Ek `I`/`O` string tabhi sahi move list hai jab har prefix me `O` se kam se kam utne `I` hon, aur totals barabar hon. Ye phir se bracket wala niyam hai, `I` matlab `(` aur `O` matlab `)`.
- Order `p` ka jawab aur bracket check ka jawab ek idea baantte hain: **sabse naya adhoora kaam sabse pehle poora hona chahiye**.

### Kisi bhi output par jaldi sanity check

Teen baatein jawab ko nazar se jaanchne deti hain. Usme theek `2n` letters hain. Baayen se padhne par `O` ki ginti kabhi `I` se aage nahi jaati. Aur agar tum moves ko kaagaz par stack ke saath dohraao, to coaches order `p` me jaate hain. Teesra check asli hai, aur ek chhote test helper ki tarah likhna jaldi hai.

### Aam galtiyan

- `while` ki jagah `if` se pop karna.
- Final empty check bhoolna.
- Khaali stack ka top dekhna.
- Dheemi language me answer string ko `+` se letter-letter banana: Python me ye har step par poori string copy kar sakta hai aur `O(n)` ko `O(n^2)` bana sakta hai.
- Moves aur `NO` dono print karna, ya namumkin order ke liye moves print karna.
- Orders ke beech siding aur `j` reset na karna: namumkin order ke bache coaches phir agle me phail jaate hain.

### Tests har galat idea ko kaise pakadte hain

- `burst` aur `rev` tests me coaches ki lambi lines hain jo ek ke baad ek jaati hain: `while` ki jagah `if` wahan `NO` kehta hai.
- `late` tests galti ko bilkul end me laate hain, jab siding me abhi coaches hain: gayab final check moves print karta hai.
- Har wo order jahan siding beech me khaali hoti hai (pehla sample) Java me `peek()` se `null` lautwata hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek coach, dono orders me do coaches, aane ka order, `10^5` coaches ka ulta order, sabse chhota namumkin order, do ulte blocks, jodiyaan badli hui, aisa order jahan coach doosron ke upar andar jaakar turant nikalta hai, aur `10^4` chhote random orders.

### Interview follow-ups

- "`n` coaches ke mumkin orders gino." Ye Catalan number `C(2n, n) / (n + 1)` hai.
- "Ek ke baad ek do sidings." Tab bahut zyada orders mumkin ho jaate hain; greedy ab sab tay nahi karta, aur samasya bahut mushkil ho jaati hai.
- "Coaches main line se seedhe bhi ja sakte hain, siding ke bina." Tab `I` ke turant baad `O` ko ek move me chhota kiya ja sakta hai, par kaunse orders mumkin hain ye nahi badalta.
- "Namumkin order ke liye wo pehla coach print karo jo samay par nahi ja sakta." Ye loop khatam hone ke pal `p[j]` hai: wo agla coach jise jaana tha jab siding abhi bhari thi.
- "Coaches `1 … n` ki jagah diye gaye order `a` me aate hain." `1, 2, …` ki jagah `a_1, a_2, …` push karo; greedy aur final check wahi rehte hain.
- "Siding me ek saath sabse zyada kitne coaches kabhi the, print karo." Har push ke baad stack ka size dekho aur maximum rakho; ulte order ke liye ye `n` hai, aane ke order ke liye 1.

**Reflection: khoj aisi lagi jaise har step par do chunaav hain, par unme se ek hamesha ghaatak tha. Ek baar ye saabit hua, khoj stack ke saath ek seedha loop ban gayi, aur usi saboot ne bataya ki jawab unique hai aur "end me khaali" hi akela check hai jo hume chahiye.**
