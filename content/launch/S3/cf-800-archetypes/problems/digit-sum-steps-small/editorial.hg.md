## Samasya

**`t` test cases hain. Har ek me ek number `s` milta hai. Wo sabse chhota positive integer print karo jiske saare digits alag-alag hon aur jinka jod theek `s` ho, ya `-1` agar aisa koi integer nahi hai.**

```
Input:
4
5
13
17
9

Output:
5
49
89
9
```

`s = 13` ke liye code `49` chalta hai: 4 + 9 = 13, aur dono 2 digits alag hain. Kisi 1-digit number ka digit sum 13 nahi hota, aur digit sum 13 wala har 2-digit number (49, 58, 67, 76, 85, 94) kam se kam 49 hai. To 49 sabse chhota hai.

## Samasya samjho

Kahani: Kavya Indore me ek gym ka locker room chalati hai. Har member ek number `s` chunta hai, aur locker code wo sabse chhota positive number hona chahiye jiske digits sab alag hon aur jinka jod `s` ho. `99` jaisa code allowed nahi, kyunki digit 9 do baar aata hai. Code kabhi 0 se shuru nahi hota, kyunki ye ek normal positive integer hai.

**Pehla sawaal jo poochna hai.** Ye chapter aasaan problems ko kuch families me baantta hai. Ye problem **digits** family ki hai, aur us family ka pehla sawaal hai: *jawab ke digits kaise dikhte hain? Kitne digits, kaun se digits, aur kis order me?* Hum in 3 hisson ka jawab 1 by 1 denge, aur jawab apne aap nikal aayega.

Input aur output, sawaalon ki shakal me:

- **`s` kya hai?** 1 se 60 tak ka ek poora number. Har test me 1 value.
- **Kitne tests?** `t` zyaada se zyaada 100 hai, to yahan speed kabhi problem nahi. Problem sahi hona hai.
- **Print kya karna hai?** Har test ki 1 line: khud code, ya `-1`.
- **Jawab `-1` kab hai?** Jab alag-alag digits ka koi set `s` tak nahi pahunch sakta. Wo limit hum abhi dhoondhenge.
- **Kya jawab unique hai?** Haan. "Sabse chhota" theek 1 number chunta hai, to output tay hai.

> **Note:** Digit problems me method sochne se pehle digits ke saare rules likh lo: kya digits repeat ho sakte hain, kya number 0 se shuru ho sakta hai, kya khud 0 allowed hai? Yahan digits repeat nahi ho sakte aur aage 0 nahi aata. Har rule jawab badalta hai.

Solution ki shakal:

```
read t -> for each s: if s is too big print -1, else build the digits -> print 1 line
```

## Hal tak pahuncho

**Chhote cases haath se.** Koi idea sochne se pehle, chhote `s` ke jawab nikalte hain aur dekhte hain.

- `s = 1` se `9`: ek hi digit chal jaata hai. Jawab khud `s` hai. 1-digit number har 2-digit number se chhota hai, to isse behtar nahi ho sakta.
- `s = 10`: koi single digit 10 nahi hota. 2 digits me pehla digit jitna ho sake chhota hona chahiye. Pehla digit 1 ho to doosra 9 chahiye: `19`. Kya pehla digit 0 ho sakta hai? Nahi, number 0 se shuru nahi hota. To 19.
- `s = 13`: pehla digit 1 ho to 12 chahiye, namumkin. Pehla 2 ho to 11, 3 ho to 10, 4 ho to 9: `49`.
- `s = 17`: 2 digits me ek hi tareeka hai, 8 + 9, to `89`.
- `s = 18`: 2 digits me sirf 9 + 9 hai, aur usme 9 repeat hota hai. To 3 digits chahiye. Sabse chhota pehla digit: 1, phir 2 digits ke liye 17 bachta hai, jo 8 + 9 hai. Jawab `189`.
- `s = 24`: 3 digits, sabse bade 3 digits 9 + 8 + 7 = 24 theek dete hain. Jawab `789`.
- `s = 25`: 3 digits zyaada se zyaada 24 dete hain, to 4 digits. Jawab `1789`.

Jawab dekho: 19, 49, 89, 189, 789, 1789. Aakhri digits hamesha sabse bade digits hain: 9, phir 8 9, phir 7 8 9. Pehla digit wo hai jo bach jaata hai.

**Andaaza (guess).** 9 lo, phir 8, phir 7, aur aise hi, jab tak fit ho. Jab agla digit bahut bada ho, to bacha hua hissa pehla digit ban jaata hai. Digits ko chhote se bade print karo.

Ye sirf andaaza hai. Ye 7 cases par fit hota hai, aur ye chapter isi baat ke baare me hai ki cases par fit hona proof nahi hai. Neeche hum ise prove karte hain.

**Example 1:** `s = 5` → `5`.

**Kyun ye example?** Ye dikhata hai ki greedy chhote `s` ko bhi sambhalta hai: pehla digit 9 pehle se bahut bada hai, to bacha hua 5 turant le liya jaata hai, aur jawab 1 digit ka hai.

**Example 2:** `s = 18` → `189`.

**Kyun ye example?** Ye pehla `s` hai jahan 2 digits kaafi nahi, sirf isliye ki digits alag hone chahiye. Jo program "alag" wala rule bhool jaata hai, wo yahan 99 print karta hai.

**Example 3:** `s = 45` → `123456789`.

**Kyun ye example?** Ye sabse bada `s` hai jiska jawab hai. 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45 har non-zero digit ko ek baar use karta hai. 0 kuch nahi jodta.

**Example 4:** `s = 46` → `-1`.

**Kyun ye example?** Alag digits zyaada se zyaada 0, 1, ..., 9 hain, aur unka total 45 hai. To 45 se upar ke kisi bhi `s` ka koi jawab nahi.

### Brute force

Sirf 10 digits hain, aur har ek ya to code me hai ya nahi. Yani 2^10 = 1024 digit sets. Har us set ke liye jiske digits ka jod `s` hai, usse bana sabse chhota number sabse chhota non-zero digit pehle rakhta hai aur baaki badhte order me. In numbers me sabse chhota rakho.

```
best = none
for every set D of different digits (1024 sets):
    if sum(D) != s: skip
    first = smallest non-zero digit in D   (no non-zero digit: skip)
    number = first, then the other digits of D in increasing order
    best = min(best, number)
print best, or -1 if none
```

Ye seedha sahi hai: ye digits ka har mumkin set dekhta hai. Har test par lagbhag 1024 · 10 steps lagte hain, to yahan kaafi tez hai. Hum ise apne asli solution ke checker ki tarah rakhte hain. Lekin ye *kyun* nahi samjhata ki jawab aisa kyun dikhta hai, aur contest me greedy likhna chhota hai.

### Optimal

Andaaze ko hum 3 steps me prove karte hain.

**Step 1: kam digits hamesha chhota.** `k` digits wala positive number kam se kam 10^(k-1) hota hai. Kam digits wala number usse chhota hai. To pehle hume sabse kam digits chahiye, aur uske baad hi sabse chhota arrangement.

**Step 2: sabse kam digits.** `k` alag digits se sabse bada jod `k` sabse bade digits ka jod hai: 9, 9 + 8 = 17, 9 + 8 + 7 = 24, 30, 35, 39, 42, 44, 45. To `s` ke liye sabse kam digits wo sabse chhota `k` hai jiska sabse bada jod kam se kam `s` ho. `s = 18` ke liye: 2 digits sirf 17 tak pahunchte hain, 3 digits 24 tak, to `k = 3`. Dhyaan do ki 0 kabhi madad nahi karta: wo ek digit badhata hai aur jod me kuch nahi jodta.

**Step 3: sabse chhota arrangement.** Digits ka set tay ho jaane par sabse chhota number unhe badhte order me likhta hai. Ab kaun sa set? Pehla digit sabse zyaada farak daalta hai, to hume pehla (sabse chhota) digit jitna ho sake chhota chahiye. Baaki `k - 1` digits ka jod zyaada se zyaada `k - 1` sabse bade digits ka jod ho sakta hai. To pehla digit kam se kam `r = s - (9 + 8 + ...)` hai, un `k - 1` digits par. Greedy baaki `k - 1` digits ke liye theek 9, 8, ... chunta hai aur pehla digit theek `r` deta hai. To kisi aur choice ka pehla digit chhota nahi ho sakta.

Kya kisi doosre set ke saath pehle digit par barabari ho sakti hai? Agar pehla digit `r` hai, to baaki `k - 1` digits ka jod theek unka maximum hona chahiye, aur maximum tak pahunchne ka ek hi tareeka hai: `k - 1` sabse bade digits lena. To set unique hai, aur greedy ka jawab sabse chhota hai.

Ek aur check: greedy ke digits sab alag hain. Bacha hua `r` tabhi liya jaata hai jab wo line 9, 8, 7, ... ke agle digit `d` se chhota ho, to `r` pehle liye gaye har digit se chhota hai. Aur `r` kabhi 0 nahi, kyunki kuch na bachte hi loop ruk jaata hai.

**Tareeka, steps me:**

```
if s > 45: print -1
rem = s, d = 9, digits = []
while rem > 0:
    take = min(d, rem)
    add take to digits
    rem = rem - take
    d = d - 1
print digits from smallest to biggest
```

Chalo `s = 32` ko is loop se chalate hain. `rem = 32`: 9 lo, `rem = 23`. 8 lo, `rem = 15`. 7 lo, `rem = 8`. 6 lo, `rem = 2`. Ab `d = 5`, par sirf 2 bacha hai, to 2 lo aur `rem = 0`. Digits 9, 8, 7, 6, 2 hain, print hote hain `26789`. Check: 2 + 6 + 7 + 8 + 9 = 32, sab alag, 5 digits, aur 4 digits sirf 30 tak pahunchte hain. Sahi.

Doosri walk, deewar ke paas: `s = 43`. 9, 8, 7, 6, 5, 4 aur 3 lo: ye 42 hai, aur `rem = 1`. Ab `d = 2`, to bacha hua 1 lo. Digits 1, 3, 4, 5, 6, 7, 8, 9 dete hain `13456789`. Step 2 se check: 7 digits zyaada se zyaada 42 tak pahunchte hain, to 8 digits chahiye, aur pehla digit kam se kam 43 - 42 = 1 hona chahiye. Hamara pehla digit 1 hai. Sahi.

**0 kabhi kyun nahi aata?** 0 pehla digit nahi ho sakta. Kahin aur ho to number ko 1 digit lamba karta hai aur jod me kuch nahi jodta, aur step 1 ke hisaab se lamba number bada hai. To sabse achche code me kabhi 0 nahi hota, aur greedy use kabhi nahi leta: `rem` 0 hote hi wo ruk jaata hai.

**Galat mod 1: "bacha hua, phir ek 9".** Chhote cases 19, 29, ..., 89 se jaldi ka andaaza ye hai: 10 se upar `s` ke liye `s - 9` aur phir ek 9 print karo. Ye 10 se 17 tak har `s` se, aur samples se, match karta hai. **Lekin ye galat jawab deta hai!** `s = 18` par ye `99` print karta hai, jisme 9 repeat hota hai. `s = 20` par ye `119` print karta hai, jiske digits ka jod sirf 11 hai. Andaaza aise cases se bana tha jinke sab 2 digits the, aur usne kabhi nahi poocha ki jawab ko kitne digits chahiye. Yahi is chapter ki galatfehmi hai: pattern fit hua, aur kisi ne prove nahi kiya.

**Galat mod 2: "jitne ho sake utne nines".** Ek aur jaana-pehchaana trick hai, jab digits repeat ho sakte hain tab digit sum `s` wala sabse chhota number: pehle `s % 9`, phir `s / 9` nines. 13 ke liye ye 49 deta hai aur 17 ke liye 89, dono sahi. 18 ke liye ye 99 deta hai: galat, kyunki 9 repeat hota hai. Ye trick ek alag problem hal karta hai, jisme "alag" wala rule nahi hai.

**Galat mod 3: `-1` bhool jaana.** Upar wala greedy loop, agar `for d = 9 down to 1` ki tarah likha ho, digits khatam hone par bas ruk jaata hai. `s = 46` par ye 1 bacha chhod kar khatam hota hai aur `123456789` print karta hai, jiska digit sum 45 hai, 46 nahi. Check `s > 45` sabse pehle aana chahiye.

> **Note:** Chhote cases se nikla pattern ek andaaza hai, jawab nahi. Andaaza "bacha hua phir 9" lagaataar 8 values par sahi tha aur uske baad hamesha galat. Poochho ki pattern *kyun* sahi hai; agar wajah nahi bata sakte, to wo pehla case test karo jahan tumhari wajah toot sakti hai, yahan `s = 18`.

**C++.** Sab kuch `int` me fit hota hai. Digits ko ek `string` me banao, phir use `reverse` karo, ya vector me jama karke peeche se print karo. Jawab ko `int` me 10 se guna karke mat banao: yahan chal jaata hai kyunki jawab zyaada se zyaada 123456789 hai, lekin string wale version me kisi limit ki chinta nahi aur wo theek wahi print karta hai jo humne banaya.

**Java.** Digits ke liye `StringBuilder` use karo aur `reverse()` ek baar call karo. Character `(char) ('0' + take)` append karo, `int` ki tarah `take` plus `'0'` nahi, warna digits ki jagah 57 jaise numbers print honge. Saare jawab 1 `StringBuilder` me jama karo aur ek baar print karo.

**Python.** `min(d, rem)` aur digits ki ek list kaafi hai; aakhir me unhe strings ki tarah join karo.

## Code likho

Type karne se pehle check karo:

- Kya `s > 45` sabse pehle, `-1` ke saath, sambhala gaya?
- Kya `rem` 0 hote hi loop rukta hai, taaki koi 0 digit na jude?
- Kya digits chhote se bade print hote hain?
- Kya har test ke liye `rem` aur `d` reset hote hain?

[[code-tabs]]

Saare 5 versions ek hi kaam karte hain. Wo limit 45 check karte hain. Phir 9, 8, 7, ... lete hain jab tak bacha hua hissa allow kare, aur aakhri liya gaya digit khud bacha hua hissa hai. Digits bade se pehle jama hue the, to print se pehle ulte kiye jaate hain. Har test 1 line jodta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain: `s = 5`, `13`, `17` aur `9`.

[[visual:digits-dry-run]]

`s = 5` ke liye loop turant 5 leta hai, kyunki 9 bahut bada hai. `s = 13` ke liye wo 9 leta hai aur phir bacha hua 4, aur `49` print karta hai. `s = 17` ke liye wo 9 leta hai aur phir 8, aur bacha hua 0 hai, to `89` print karta hai. `s = 9` ke liye wo 9 leta hai aur ruk jaata hai. Output 5, 49, 89, 9 hai, expected output jaisa hi.

Edge cases haath se:

- `s = 1`: 1 lo, `1` print karo. Sabse chhota `s`.
- `s = 9` aur `s = 10`: `9` aur `19`. 1 digit se 2 digits par badlaav.
- `s = 17` aur `s = 18`: `89` aur `189`. 2 digits se 3 par badlaav, sirf "alag" wale rule ki wajah se.
- `s = 45`: `123456789`, har non-zero digit ek baar.
- `s = 46` se `60` tak: `-1`.

Phir saari 60 values par brute force ke against ek stress test:

```
echo "1 0 all" | python3 gen.py > t.in
python3 brute.py < t.in > a.out
python3 reference.py < t.in > b.out
cmp a.out b.out && echo same
```

Saari 60 values par dono match karte hain. Dono pattern wale versions reference se alag aate hain, aur theek ek jaisi values par.

Chalo unhe theek se ginte hain, kyunki stress test ko numbers dene chahiye, feelings nahi. "Bacha hua phir 9" version 18 se 45 tak har `s` ke liye 2-digit ya 3-digit string print karta hai, aur unme se koi sahi nahi, to wo 28 values par alag hai. "Nines" version `s % 9` aur nines print karta hai; 18 se 45 tak aisi har string me kam se kam 2 nines hain, to wo bhi saari 28 par alag hai. Dono reference se 1 se 17 tak aur 46 se 60 tak ke `s` par match karte hain, isiliye samples ne unhe nahi pakda.

> **Note:** Problem ke samples aksar sirf aasaan hissa cover karte hain. Yahan har sample me `s ≤ 17` ya `s > 45` hai. Apni reasoning ke har "turning point" ke theek baad apne cases chalao: 9 ke baad, 17 ke baad, 45 ke baad.

**Time complexity:** har test O(1): loop zyaada se zyaada 9 digits leta hai. Kul O(`t`).

**Space complexity:** har test O(1), plus output.

Dilchasp baatein:

- **Pehle gino, phir sajao.** Digits ki ginti kisi bhi digit se zyaada maayne rakhti hai, to proof pehle ginti kam karta hai, phir pehla digit.
- **Sabse bade digits aakhir me.** Pehla digit chhota rakhne ke liye baaki digits ko jitna ho sake jod uthana chahiye, to wo 9, 8, 7, ... hain.
- **45 ek pakki deewar hai.** Alag digits ka jod zyaada se zyaada 0 + 1 + ... + 9 = 45 hai, to `-1` wala case sochte hi aasaan hai, aur na socho to bhoolna aasaan.

Humne kaise test kiya:

- Saare 1024 digit sets wale brute force ne 1 se 60 tak har `s` check kiya.
- 18 se 45 tak ki values dono pattern andaazon ko pakadti hain.
- 46 se 60 tak ki values chhoota hua `-1` pakadti hain.
- 1 input me kai tests check karte hain ki `rem` aur `d` reset hote hain.

Aam galtiyan:

- 2-digit cases se "bacha hua phir 9" ka andaaza lagana.
- Repeat hote digits allow karna.
- `s > 45` ke liye `-1` bhool jaana.
- Digits bade se pehle print karna, jaise `49` ki jagah `94`.
- Number 0 se shuru karna.

Is chapter ke related problems: `distinct-digit-year` (ek aur digits sawaal jahan "saare digits alag" rule hai) aur `lucky-digits-count` (kuch allowed digits se bane numbers ginna).

Interview follow-ups:

- **Agar digits repeat ho sakte hon to?** Tab galat mod 2 ka trick hi sahi jawab hai: pehle `s % 9`, phir `s / 9` nines, aur har `s` ka jawab hai.
- **Agar sabse chhota nahi, sabse bada number chahiye to?** Ab zyaada digits behtar hain, to sabse chhote digits 0, 1, 2, ... lo jab tak fit hon, jo bache use unme se sabse bade me jodo, aur digits bade se pehle likho. `s = 10` ke liye digits 0, 1, 2, 3 aur 4 ka jod theek 10 hai, to jawab `43210` hai.
- **Agar ek digit, maan lo 9, mana ho to?** Wahi proof chalta hai, 9, 8, 7, ... ki jagah digits 8, 7, 6, ... ke saath; limit 45 ki jagah 36 ho jaati hai.
- **Agar theek `k` digits use karne hon to?** Tab jod `k` sabse chhote aur `k` sabse bade digits ke beech hona chahiye, aur wahi "pehla digit jitna ho sake chhota" wala tark unhe 1 by 1 chunta hai.

**Revision card:** digits alag hone chahiye, to jod zyaada se zyaada 45 hai (usse upar `-1`). 9, 8, 7, ... lo jab tak fit hon, phir bacha hua, aur chhote se pehle print karo. Proof: pehle kam digits, phir sabse chhota pehla digit. Jaal: "bacha hua phir 9", repeat hote nines, `-1` nahi.

**Pehle poochho ki jawab ke digits kaise dikhte hain, chhote cases se andaaza lagao, aur phir us andaaze par bharosa karne se pehle use prove karo.**
