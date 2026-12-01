## Samasya

**`n` dost ek circle me baithe hain. Round `i` me ginti us dost se shuru hoti hai jiski baari hai (wo 1 bolta hai), aur jo dost `k_i` bolta hai wo nikal jaata hai; agla round uske baad wale dost se shuru hota hai. Dost jis kram me nikalte hain wo print karo.**

```text
Input              Output
7                  3 1 7 4 5 6 2
3 5 10 2 7 1 4
```

Round 1 dost 1 se 3 ginta hai aur dost 3 tak pahunchta hai. Round 2 dost 4 se shuru hota hai; 6 dost bache hain, to chit 5 dost 1 par padti hai. Round 3 dost 2 se shuru hota hai; 5 dost bache hain, to chit 10 chit 5 jaisi hai aur dost 7 par padti hai. Phir 4, 5 aur 6 nikalte hain, aur dost 2 winner hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sabse zaroori hain: "kya shuru karne wala dost 1 ginta hai?", "agla round kahan se shuru hota hai?" aur "chit kitni badi ho sakti hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Dost ek **circle** banate hain, seat ke kram `1, 2, ..., n` me, aur circle har round ek dost se **chhota** hota hai.
- Jis dost ki baari hai wo **1** bolta hai, to chit `k` uske daayen `k - 1` jagah par padti hai.
- Chit **har round alag** hai: `k_1, k_2, ..., k_n`.
- Agla round nikle hue dost ke **theek baad** wale dost se shuru hota hai.
- Hum **saare** `n` dost nikalne ke kram me print karte hain; aakhri winner hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> leaveOrder(int n, const vector<long long>& chits) {
    // build the circle
    // for each round: find the leaver, remove him, move the start
}
```

Har line abhi nahi pata. Par ye pata hai ki har chit ka ek round hai, aur har round teen kaam karta hai: dhoondho, hatao, aage badho.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Akela dost round 1 me nikalta hai aur winner hai.
- Kya chit 1 ho sakti hai? **Haan.** Tab ginti shuru karne wala dost nikalta hai.
- Chit kitni badi ho sakti hai? **10^9 tak**, circle ke doston se kahin zyada.
- Kitne dost? **6 · 10^4 tak.**
- Kya chits ke baare me koi vaada hai? **Haan**: chhota raasta chalne par kul walk zyada se zyada `2 · 10^6` steps hai.

### Round ke baare me sawaal

- Ginti daayen jaati hai ya baayen? **Daayen**, `next` ke saath.
- Agar chit circle se badi ho, to kya hum phir ghoomte hain? **Haan**, jitni baar zaroorat ho.
- Dost nikalne ke baad agla 1 kaun bolta hai? **Uske theek baad wala dost.**
- Kya aakhri round maayne rakhta hai? **Haan**: 1 dost bacha ho to koi bhi chit us par padti hai, aur wo aakhir me print hota hai.

### Output ke baare me sawaal

- Ek line? **Haan**, spaces se alag `n` numbers.
- Kya koi dost do baar aa sakta hai? **Nahi.** Har dost theek ek baar nikalta hai.

> **Note:** "Chhota raasta chalna" is samasya ka chhupa idea hai. Statement iska ishaara karta hai, aur kul walk ka vaada sirf tab sach hai jab tum ise use karo. Jo solution hamesha daayen chalta hai wo sahi hai par bahut dheema ho sakta hai.

Chalo kaam ko ek baar apne shabdon me kehte hain: **"`n` baar: chit ko abhi wale circle ke hisaab se chhota karo, current starter se us dost ko dhoondho, use bahar karo, aur uske daayen padosi ko agli ginti shuru karne do."** Agar kisi simulation ki samajh aise ek vaakya me aa jaaye, to code aksar kuch lines me aa jaata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Circle ko seat ke kram me likhte hain aur 1 bolne wale dost ko brackets se mark karte hain.

```text
circle [1] 2 3 4 5    chit 2    count: 1 says 1, 2 says 2    -> 2 leaves
circle 1 [3] 4 5      chit 2    count: 3 says 1, 4 says 2    -> 4 leaves
```

**Kyun ye example?** Ye ginti ka niyam pakka karta hai: shuru karne wala dost 1 bolta hai, to chit 2 daayen **ek** jagah hai, do nahi. Aur agla round nikle hue dost ke theek baad se shuru hota hai.

```text
circle [1] 2 3 4 5    chit 13   13 - 1 = 12 places right; 12 mod 5 = 2   -> 3 leaves
```

**Kyun ye example?** Chit circle se badi hai. 5 ke circle par daayen barah jagah do poore round aur 2 jagah hai. Sirf `(k - 1) mod r` maayne rakhta hai.

```text
circle [1] 2 3 4 5 6 7 8 9 10    chit 10   9 places right = 1 place left   -> 10 leaves
```

**Kyun ye example?** Daayen 9 jagah chalna dost 10 tak pahunchta hai. Par dost 10 dost 1 ke **theek bagal** me, uske baayen baitha hai. Circle par `m` jagah daayen wahi seat hai jo `r - m` jagah baayen. Yahan ye 9 ki jagah 1 step hai.

Haath se chalane ke liye hum pehla sample lenge: isme daayen ek chhota walk, baayen do chhote walks, circle se badi ek chit, aur aisi chits hain jo shuru karne wale dost ko nikaalti hain.

Kuch observations:

- Har round ko teen cheezein chahiye: start se daayen `m = (k - 1) mod r` jagah wala dost, use hatana, aur uske baad wala dost.
- `r` doston ke circle par wahi seat `m` jagah daayen **aur** `r - m` jagah baayen hai. Dono me chhota zyada se zyada `r / 2` hai.
- Line ke beech se dost hatana array me mehenga hai par linked list me O(1), agar node hamare paas ho.
- **Baayen** chalne ke liye har node ko baayen wale dost ka link chahiye. To list **doubly** linked honi chahiye. Ghoom-ghoom kar chalne ke liye wo **circular** honi chahiye.

### Circle banana

Pehle round se pehle hum do arrays bharte hain. Dost `p` ke daayen `p + 1` aur baayen `p - 1` hai, sivaay numbering ke siron ke, jahan circle band hota hai: dost `n` ke daayen dost 1 hai, aur dost 1 ke baayen dost `n`. Do formulas saare cases sambhaal lete hain:

```python
nxt[p] = p % n + 1          # n -> 1, every other p -> p + 1
prv[p] = (p - 2) % n + 1    # 1 -> n, every other p -> p - 1
```

Inhe siron par jaancho. `p = n` ke liye `n % n + 1 = 1`. `p = 1` ke liye `(1 - 2) % n + 1 = (-1) % n + 1`, jo Python me `n - 1 + 1 = n` hai. C, C++, Java aur JavaScript me negative number ka `%` negative hota hai, to wo versions iski jagah `(p - 2 + n) % n + 1` likhte hain. `n = 1` ke liye dono formulas 1 dete hain: akela dost dono taraf khud ka padosi hai, ek ka circle.

### Brute force

Sabse seedha idea circle me bache doston ki ek Python list hai, seat ke kram me, aur 1 bolne wale dost ka index `start`:

```python
alive = list(range(1, n + 1))
start = 0
for k in chits:
    idx = (start + k - 1) % len(alive)
    order.append(alive.pop(idx))
    start = idx % len(alive) if alive else 0
```

Pop ke baad nikle hue dost ke theek baad wala dost index `idx` me khisak aata hai, to agla round `idx` se shuru hota hai (agar nikalne wala list ka aakhri tha to ghoom kar 0). Ye sahi hai, aur index ka hisaab O(1) hai. Kharcha `pop(idx)` ka hai: ye `idx` ke baad ki har entry khiskaata hai, `n` tak. `n` rounds me ye lagbhag `n² / 2` khiskaav hai, `n = 6 · 10^4` ke liye `1.8 · 10^9`. Python ka `pop` tez C code me khiskaata hai, par idea phir bhi quadratic hai. Aur jo learner har round list dobara banata hai, jaise `alive = [p for p in alive if p != victim]`, wo yahi quadratic kharcha dheeme Python steps me chukata hai.

### Better: circular list, daayen chal kar

Chalo circle ko ek **circular linked list** me rakhte hain: `nxt[p]` `p` ke daayen wala dost hai. Hum ek pointer `cur` rakhte hain, wo dost jo 1 bolta hai. Ek round:

1. `m = (k - 1) % r`.
2. `m` steps chalo: `cur = nxt[cur]`, `m` baar.
3. `cur` nikalta hai. Use unlink karo, aur `cur` ko uske baad wale dost par set karo.
4. `r = r - 1`.

Ab hatana O(1) hai. Par walk `m` steps hai, aur `m` `r - 1` jitna bada ho sakta hai. Agar chits baar-baar shuru karne wale dost ke theek **baayen** padein, to har round lagbhag poora circle chalta hai: phir se lagbhag `n² / 2` steps. Hamare anti tests theek yahi karte hain.

### Optimal

List ko **doubly linked** bhi banao: `prv[p]` `p` ke baayen wala dost hai. Ab har round kisi bhi taraf chal sakta hai:

- agar `m ≤ r - m`: `nxt` se daayen `m` steps chalo;
- warna: `prv` se baayen `r - m` steps chalo.

Dono walks ek hi dost par khatam hoti hain. Phir use O(1) me unlink karo:

```python
before = prv[victim]
after = nxt[victim]
nxt[before] = after
prv[after] = before
cur = after
```

Vaada kehta hai ki saare rounds par `min(m, r - m)` ka jod zyada se zyada `2 · 10^6` hai. Theek yahi is solution ki kul walk hai, to chits kitni bhi badi hon, ye tez hai.

"m daayen" "r - m baayen" wali seat kyun hai? Seats ko shuru karne wale dost se gino: wo jagah 0 par hai, uske daayen wala jagah 1 par, aur aise hi jagah `r - 1` tak, jo uske baayen wala dost hai. Daayen `m` jagah chalna jagah `m` par pahunchta hai. Jagah 0 se baayen ek jagah chalna jagah `r - 1` par pahunchta hai; baayen `j` jagah chalna jagah `r - j` par. `j = r - m` ke saath ye jagah `m` hai. Dono walks mil jaati hain.

> **Note:** Yahan circular list ko sentinels nahi chahiye. Koi node kabhi "pehla" ya "aakhri" nahi hota, aur har dost ke hamesha do asli padosi hote hain, tab bhi jab sirf ek dost bacha ho: tab `nxt[p] = prv[p] = p`, aur use unlink karna aisa kuch nahi badalta jo baad me use ho.

### Unlink, aur phir haath se chalana

Nikalne wale ko hatana paanch chhoti lines hai, aur yahan unka koi bhi kram surakshit hai, kyunki humne pehle dono padosi bacha liye. Dost `a`, `v`, `b` ko ek line me socho, jisme `v` nikal raha hai:

```text
before:   a <-> v <-> b
nxt[a] = b:   a -> b, but b still points back at v
prv[b] = a:   a <-> b   (v is out of the circle)
```

Hum `nxt[v]` ya `prv[v]` saaf **nahi** karte. Ab koi `v` tak nahi pahunch sakta, kyunki koi link uski taraf point nahi karta; uske apne bahar jaane wale links nuksaan nahi karte. Phir `cur = b`: agle round me dost `b` 1 bolta hai. Jab sirf ek dost bacha ho, to `a`, `v` aur `b` sab ek hi dost hain, aur do writes bas uske links ko phir khud par set karte hain, jo kuch nahi badalta.

Chalo pehla sample haath se chalate hain. Seats `1..7`, `cur = 1`.

```text
round  r  chit  m = (k-1) mod r  r - m  walk            leaver  next cur
1      7  3     2                5      2 right: 1->2->3   3      4
2      6  5     4                2      2 left:  4->2->1   1      2
3      5  10    4                1      1 left:  2->7      7      2
4      4  2     1                3      1 right: 2->4      4      5
5      3  7     0                3      0 steps            5      6
6      2  1     0                2      0 steps            6      2
7      1  4     0                1      0 steps            2      -
```

Kuch rows ko dhyaan se dekhna chahiye.

- **Round 2.** Dost 3 ke nikalne ke baad circle `1 2 4 5 6 7` hai. Ginti 4 se shuru hoti hai: daayen chaar jagah `5, 6, 7, 1` hai. 4 se baayen do jagah `2, 1` hai. Wahi dost, aadhi walk.
- **Round 3.** Circle `2 4 5 6 7` hai, start 2 par. Chit 10 daayen `9 mod 5 = 4` jagah hai; 2 ke baayen ek jagah 7 hai, kyunki 1 nikal chuka hai aur 7 ab 2 ke bagal me hai.
- **Round 4.** Phir 2 se start: 7 ke nikalne ke baad 7 ke baad wala dost 2 hai. 2 ke daayen ek jagah 4 hai (3 bahut pehle nikal gaya).
- **Rounds 5 se 7.** Har `m` 0 hai, to ginti shuru karne wala dost hi nikalta hai.

Kram `3 1 7 4 5 6 2` hai, expected jaisa hi. Walks 2, 2, 1, 1, 0, 0, 0 steps thi: kul 6. Sirf daayen chalne wala version 2, 4, 4, 1, 0, 0, 0 leta: 11 steps.

Chalo doosra sample bhi jaanchte hain, kyunki uski chits bahut badi hain:

```text
round  r  chit         m  r - m  walk           leaver  next cur
1      5  1000000000   4  1      1 left: 1->5      5       1
2      4  5            0  4      0 steps           1       2
3      3  6            2  1      1 left: 2->4      4       2
4      2  999999999    0  2      0 steps           2       3
5      1  1            0  1      0 steps           3       -
```

`999999999 mod 5 = 4`, to round 1 ek step baayen hai, dost 5 tak. Kram `5 1 4 2 3` milta hai. Kisi ne `10^9` steps nahi chale; kisi ne do bhi nahi.

Ek aur haath ka run, aise case par jo daayen chalne wale solution ke liye daravna lagta hai: chhe dost aur chits `6 5 4 3 2 1`. Har round chit bache doston ki ginti ke barabar hai, to `m = r - 1`: nikalne wala shuru karne wale dost ke theek **baayen** wala dost hai.

```text
round  r  chit  m  walk           leaver  next cur
1      6  6     5  1 left: 1->6      6       1
2      5  5     4  1 left: 1->5      5       1
3      4  4     3  1 left: 1->4      4       1
4      3  3     2  1 left: 1->3      3       1
5      2  2     1  1 right: 1->2     2       1
6      1  1     0  0 steps           1       -
```

Dost 1 har round shuru karta hai, aur dost `6 5 4 3 2 1` ke kram me nikalte hain. Chhote raaste wali walk kul 5 steps leti hai. Sirf daayen chalna `5 + 4 + 3 + 2 + 1 = 15` steps leta; `6 · 10^4` doston par yahi pattern lagbhag `1.8 · 10^9` steps leta hai. Round 5 me `m = 1` aur `r - m = 1` barabar hain; hamara niyam `m <= r - m` daayen wali walk chunta hai, aur koi bhi choice theek hai.

### Galat mod

Ek galat mod jo dekhna chahiye: "chit ko circle ke size se mod karte hain, aur circle me `n` dost hain".

```java
long m = (k - 1) % n;     // n never changes
```

Round 1 me ye sahi hai. Round 2 se circle me kam dost hain, aur `(k - 1) mod n` ab sahi jagahon ki ginti nahi. Pehle sample par round 3 me 5 dost aur chit 10 hai: `9 mod 7 = 2`, par sahi value `9 mod 5 = 4` hai. Walk dost 7 ki jagah dost 5 par padti hai. **Seekh: circle chhota hota hai; har modulo ko abhi wala size use karna chahiye.**

Doosra galat mod ye hai ki agla round kahan se shuru ho:

```python
cur = before    # should be: cur = after
```

Links sahi update hote hain, par ginti ek seat pehle shuru hoti hai. Pehle sample par round 2 dost 4 ki jagah dost 2 se shuru hota, aur wahan se har jawab khisak jaata hai. **Seekh: node hatane ke baad tay karo ki kahani kis padosi se aage chalti hai, aur use comment me likho.**

Teesra galat mod dheema wala hai: sirf daayen chalna. Ye sahi jawab print karta hai. Jin tests me chits shuru karne wale dost ke theek baayen padti hain, wahan har round lagbhag poora circle chalta hai. `n = 6 · 10^4` ke saath ye lagbhag `1.8 · 10^9` steps hai, jo C++ me bhi time se bahar jaata hai.

Chautha rebuild hai: `alive = [p for p in alive if p != victim]`. Ye sahi hai aur bharosa karne me aasaan, par har round `O(r)` Python kaam hai.

### Kya singly list baayen chal sakti hai?

Ek jigyaasu learner pooch sakta hai: circular **singly** list par kya "ek step baayen" bas "`r - 1` steps daayen" nahi hai? Hai, aur yahi to dikkat hai. `prv` ke bina baayen wale dost tak pahunchne ka ek hi tareeka poora chakkar lagana hai. Seat wahi hai; kharcha nahi. Doosra arrow hume koi aisi seat nahi deta jahan hum pehle na pahunch sakte. Ye baayen ki paas wali seats tak ek **sasta raasta** deta hai. Isi wajah se ye samasya doubly list maangti hai.

### Apna solution jaanchna

Aise simulations lagbhag sahi likhna aasaan hai. Ek achhi aadat **stress test** hai: brute force likho (`pop` wala array), bahut se chhote random cases banao (jaise `n` 1 se 8 aur chits 1 se 20), aur dono outputs milao. Upar ke zyaadatar galat mod kuch sau random cases me dikh jaate hain: `n` se modulo circle se badi chit wale pehle case par, aur restart-before `n ≥ 3` wale lagbhag har case par. Chhote random tests saste hain, aur wo bugs pakadte hain jo haath ke run chhod dete hain, kyunki hum haath se "achhe" examples chunte hain.

### Vaada kyun chahiye

Kya "chhota raasta chalna" hamesha tez hai? Nahi. Agar har chit shuru karne wale dost ke **saamne** wali seat par padti, to dono walks `r / 2` steps hotin, aur saare rounds mila kar lagbhag `n² / 4` steps. Constraints ka vaada ise rokta hai: tests ki chits `Σ min(m, r - m) ≤ 2 · 10^6` rakhti hain. Aise vaade ke bina akeli list ye nahi kar sakti; tumhe ek tree chahiye jo "circle me bacha `m`-va dost" `O(log n)` me dhoondhe, jaise neeche follow-ups me. Is chapter me baat ye dekhne ki hai ki doosra arrow lambi walk ko chhoti bana deta hai.

### Tests vaade ko kaise use karte hain

Bade tests round dar round bante hain. Har round ke liye test banane wala pehle ek chhoti doori `x` aur ek taraf chunta hai, phir `m = x` (daayen `x` jagah) ya `m = r - 1 - x` (baayen `x + 1` jagah) set karta hai, aur aakhir me chit ko kisi random `j` ke liye `m + 1 + r · j` likhta hai, taaki walk chhoti hone par bhi zyaadatar chits bahut badi hon. Anti tests har baar baayen taraf chunte hain: daayen chalne wale solution ke liye in me se har round lagbhag poora circle hai. Chhoti walks ka jod `2 · 10^6` ke andar rehne ke liye jaancha jaata hai, to tumhara solution vaade par poora bharosa kar sakta hai; use kabhi kisi fallback ki zaroorat nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `nxt[n] = 1` aur `prv[1] = n` hai, taaki list circular ho? Haan.
- Kya `m` **abhi wale** `r` se nikala jaata hai, `n` se nahi? Haan.
- Kya hum `m` ko `r - m` se compare karke chhota raasta chalte hain? Haan.
- Kya agla round `after` se shuru hota hai, nikalne wale ke daayen wala dost? Haan.
- Kya har round ke baad hum `r` ghataate hain? Haan.
- Kya `k` aise type me hai jo `10^9` rakh sake? Haan; `k - 1` aur `m` 32 bits me aa jaate hain, par C, C++ aur Java me surakshit rehne ke liye hum 64-bit types use karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko round dar round dekhte hain: har frame chit, chhoti ki gayi value `m`, code kis taraf aur kitna chalta hai, aur kaun nikalta hai, dikhata hai.

[[visual:antakshari-dry-run]]

### Time complexity kya hai?

Circle banana `O(n)` hai. Har round ek `%`, `min(m, r - m)` steps ki walk aur ek O(1) unlink karta hai. Time complexity `O(n + Σ min(m_i, r - m_i))` hai, jise vaada zyada se zyada lagbhag `6 · 10^4 + 2 · 10^6` steps rakhta hai.

Anti tests par, jahan chits start ke theek baayen padti hain, baaki ideas se milao:

- `pop` wala array: lagbhag `n² / 2 = 1.8 · 10^9` khiskaav;
- circular list, sirf daayen chal kar: lagbhag `1.8 · 10^9` steps;
- circular doubly list, chhota raasta: zyada se zyada `2 · 10^6` steps.

Seconds me: chhote raaste wali walk C++ me kuch milliseconds aur Python me ek second se kaafi kam leti hai. Dono quadratic ideas usi input par C++ me kai seconds aur Python me kai minutes maangte hain.

### Space complexity kya hai?

`n + 1` size ke do arrays aur jawab: `O(n)`.

### Dilchasp observations

- Average me walks chhoti hain, par ek akela round phir bhi `r / 2` steps tak chal sakta hai; vaada kul ke baare me hai, har round ke baare me nahi.
- Har chit 2 ho to ye lesson ka classic elimination circle hai. Har round alag chit ke saath winner ka koi saaf formula nahi, to hum simulate karte hain.
- Ginti shuru karne wala dost tab nikalta hai jab `m = 0`, yaani jab `k` `r` ka multiple plus 1 ho.
- Chit ka size kabhi maayne nahi rakhta, sirf `(k - 1) mod r`. `10^9` ki chit utni hi sasti hai jitni 3 ki.
- JavaScript numbers `2^53` tak exact hain, to `k - 1` aur `%` wahan bhi surakshit hain; C aur C++ chits ko `long long` me sirf isliye padhte hain ki seemayein badhein to bhi surakshit rahein.
- Yahan doubly list zyaadatar samasyaon se alag wajah se use hoti hai: O(1) delete ke liye nahi (circular singly list bhi "pichhle" pointer ke saath chal kar O(1) me delete kar sakti hai), balki **baayen** chalne ke liye.

### Aam galtiyan

- Chit ko bache doston ki jagah `n` se mod karna.
- Shuru karne wale dost ko 1 ki jagah 0 ginna (`k - 1` ki jagah `k` steps chalna).
- Agla round nikalne wale se pehle wale dost se, ya nikalne wale ki purani seat se shuru karna.
- Sirf daayen chalna, jo sahi hai par anti tests par bahut dheema.
- Har round circle me bache doston ka array dobara banana.
- Baayen chalte waqt dono padosiyon me gadbad: baayen chalna `prv` use karta hai, aur unlink ke baad agla start phir bhi `nxt[victim]` hai, daayen.
- Bhoolna ki ek dost bacha ho to `nxt[p] = prv[p] = p`; jo code do alag padosi maanta hai wo wahan toot sakta hai.

### Edge cases jo hamare tests jaanchte hain

Chits 1 aur `10^9` ke saath `n = 1`, `n = 2`, bache doston ke barabar chits (starter ke baayen wala nikalta hai), 1 ki chits (kram `1, 2, ..., n` hai), bache doston se ek zyada chits (starter nikalta hai), har doosre dost wale rounds, kai poore rounds wali chits, aur zyaadatar baayen walks ke saath `6 · 10^4` dost.

### Interview follow-ups

- "Vaada hata do: chits koi bhi numbers hain." Seats par ek Fenwick tree use karo, circle me bache dost ke liye 1. "Start se daayen `m` jagah wala dost" ban jaata hai "abhi maujood `j`-va dost", jise Fenwick tree binary-lifting walk se `O(log n)` me dhoondhta hai. Kul `O(n log n)`.
- "Sirf winner print karo." Tab bhi poora simulation chahiye, kyunki chits badalti hain; ek fixed chit ke saath winner ke liye ek jaana-maana recurrence hai.
- "Kuch chits kehti hain 'baayen gino'." Doubly list pehle se baayen chalti hai; sirf `m` ke formula ki disha badalti hai.
- "Rounds ke beech dost circle me jud bhi sakte hain." Pakde hue node ke bagal me node daalna doubly list me O(1) hai; size `r` ek badhta hai.
- "Har round ke baad batao ki starter ke saamne kaun baitha hai." Vaade ke bina iske liye wahi Fenwick tree chahiye; list ke saath ye `r / 2` steps ki walk hai, har round karne ke liye bahut dheemi.
- "Ek saath bahut se games chalte hain, har ek ka apna circle aur chits." Har game ke liye wahi function chalao; tab vaada har game ka hoga, aur kul time jod hai.

**Reflection: circle par ek taraf `m` steps doosri taraf `r - m` steps hai, aur ise use karne ke liye har node par ek doosra arrow hi kaafi hai; walk ko tez karne se pehle poochho ki kya tum kam chal sakte ho.**
