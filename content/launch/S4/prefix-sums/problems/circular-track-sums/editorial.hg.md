## Samasya

**`n` stalls ek ring me khade hain, aur stall `i` har baar `v[i]` rupaye deta hai jab toy train wahan rukti hai. Har sawaal `(s, k)` me train stall `s` se shuru hoti hai aur clockwise `k` stops karti hai. Wo kul kitne paise ikattha karti hai, print karo.**

```
Input:
5 3
4 0 7 2 5
2 3
4 4
3 12

Output:
9
11
45
```

Ring ka ek poora lap 4 + 0 + 7 + 2 + 5 = 18 laata hai. Stall 2 se 3 stops stalls 2, 3 aur 4 par jaate hain: 0 + 7 + 2 = 9. Stall 4 se 4 stops stalls 4, 5, 1 aur 2 par jaate hain, kyunki stall 5 ke baad ring wapas stall 1 par aata hai: 2 + 5 + 4 + 0 = 11. Stall 3 se 12 stops 2 poore laps (36) hain aur phir stalls 3 aur 4 (7 + 2 = 9), to 45.

## Samasya samjho

Turant code par mat koodo. Ring aur ek bahut bade number wali samasya ko "lagbhag sahi" karna aasan hai, aur "lagbhag sahi" hidden tests par fail hota hai. To pehle statement ko tukdon me todte hain.

- **Stalls ek ring banate hain.** Stall `n` ke baad stall 1 aata hai. Koi aakhri sira nahi jahan se gir jaayein.
- **Sawaal ek shuru `s` aur stops ki ginti `k` hai.** Pehla stop khud stall `s` hai, uske baad wala stall nahi. To `k = 1` sirf `v[s]` ikattha karta hai.
- **Stall har visit par paise deta hai.** Agar train stall 3 ke paas se 5 baar guzarti hai, to stall 3 5 baar deta hai. Kuch bhi "khatam" nahi hota.
- **`k` `n` se bahut bada ho sakta hai.** `n = 3` aur `k = 10^9` ke saath train ring ke 3 · 10^8 se zyada chakkar lagati hai.
- **`k = 0` allowed hai.** Tab koi stop nahi, aur jawab 0 hai.

Pehli baat ko pakka karna zaroori hai. Agar tum "train stall `s` se shuru hoti hai aur `k` stops karti hai" ko "wo stall `s` chhodti hai aur agle `k` stalls par rukti hai" padhoge, to har jawab ek stall khisak jaayega. Sample 1 ye tay kar deta hai: stall 2 se 3 stops ka jawab 9 = 0 + 7 + 2 hai, yaani stalls 2, 3 aur 4.

Hal pata nahi, par dhaancha pata hai:

```
read n, q and the n values
prepare something from the values (once)
for each question (s, k):
    answer = money of stops s, s+1, ..., k stops in all, wrapping after n
    print answer
```

Beech ka hissa abhi nahi pata, par input, output aur ye pata hai ki kaam "ek baar" aur "har sawaal" me bant-ta hai.

> **Note:** Interview me hal se pehle poochho: kya pehla stop ginta hai? Agar `k` 0 ho to? Kya `k` `n` se chhota, `n` se bada, `n` ka multiple ho sakta hai? Har jawab code badalta hai. Sawaal chhote hain, par kisi ek par galat andaaza galat program deta hai.

### Input ke sawaal

- Kitne stalls? **1 se 5 · 10^4 tak.** 1 stall ka ring bhi allowed hai: har stop stall 1 par.
- Kitne sawaal? **1 se 3 · 10^4 tak.**
- Kya value 0 ho sakti hai? **Haan.** Ek stall kuch na de, ye ho sakta hai. Values 0 se 10^4 tak, kabhi negative nahi.
- Kya `k` 0 ho sakta hai? **Haan.** Tab jawab 0 hai.
- `k` kitna bada ho sakta hai? **10^9 tak.**
- Kya `s` hamesha asli stall hai? **Haan, `1 ≤ s ≤ n`.**

### Output ke sawaal

- Kitni lines? **Theek `q`,** har sawaal ki ek, input ke order me.
- Jawab kitna bada ho sakta hai? **10^9 · 10^4 = 10^13 tak.** Ye 2,147,483,647 (sabse bada `int`) se lagbhag 4,600 guna bada hai. To har jawab ko 64 bits chahiye: C++ me `long long`, Java me `long`.
- Kya jawab unclear ho sakta hai? **Nahi.** Stops tay hain, to total tay hai.

Ab pata hai kya poocha gaya hai. Chalo ise jaldi answer karne ka tareeka dhoondhte hain.

## Hal tak pahuncho

Chalo chhote rings par kuch sawaal haath se karte hain, aur dekhte hain ki hum kya kar rahe hain.

**Example 1:** values `4 0 7 2 5`, sawaal `(2, 3)` → 9.

**Kyun ye example?** Ye sabse seedha case hai. Stops ring ke andar rehte hain aur stall `n` paar nahi karte. Ye bas "lagaatar 3 values ka jod" hai. Agar ye bhi na ho paaye, to baaki sab bekaar hai.

**Example 2:** values `4 0 7 2 5`, sawaal `(4, 4)` → 11.

**Kyun ye example?** Stops aakhir ke paas shuru hote hain aur **stall 5 se stall 1 par cross karte hain**. "4 se 7 tak" jaisa seedha range hota hi nahi, kyunki stall 6 ya 7 hai hi nahi. Yahi wrap-around hai, aur zyaadatar off-by-one bugs yahin rehte hain.

**Example 3:** values `3 1 4 1`, sawaal `(3, 8)` → 18 aur `(4, 6)` → 13.

**Kyun ye example?** `k` `n` se bada hai. 4 ke ring par 8 stops theek 2 laps hain, kuch bacha nahi, aur 6 stops 1 lap plus 2 stops hain jo wrap hote hain. "Kuch bacha nahi" wala case maasoom lagta hai, par hum dekhenge ki ye wrap likhne ke ek aam tareeke ko tod deta hai.

Chalo Example 3 ka doosra sawaal, `(4, 6)`, pehle stop se chalate hain:

- Stop 1: stall 4, deta hai 1. Chalta total 1.
- Stop 2: stall 1 (stall 4 ke baad stall 1 aata hai), deta hai 3. Total 4.
- Stop 3: stall 2, deta hai 1. Total 5.
- Stop 4: stall 3, deta hai 4. Total 9.
- Stop 5: stall 4, deta hai 1. Total 10.
- Stop 6: stall 1, deta hai 3. Total 13.

Jawab 13 hai. Stops 1 se 4 dekho: unhone 4 stalls me se har ek ko theek ek baar visit kiya, kisi order me, aur 9 laaye, jo saari values ka jod hai. Stops 5 aur 6 phir stops 1 aur 2 ko dohraate hain. Ye pehla asli observation hai.

Observations:

- **Lagaatar koi bhi `n` stops har stall ko theek ek baar visit karte hain.** Kahan se shuru karo, farak nahi padta. To lagaatar koi bhi `n` stops `total = v[1] + ... + v[n]` laate hain.
- **To `k` stops kuch poore laps aur ek bacha hissa hain.** `laps = k / n` (integer division) aur `rem = k % n` ke saath train `laps` poore laps lagati hai, jinki keemat `laps · total` hai, aur phir stall `s` se dobara `rem` stops.
- **Bacha hissa lagaatar stalls ki ek chhoti run hai.** `rem < n`, to bacha hissa har stall ko zyada se zyada ek baar visit karta hai. Ye ring ka ek range hai jo `s` se shuru hota hai, aur shayad `n` ke paar wrap hota hai.
- **Jawab 10^13 ho sakta hai.** Shuru se 64 bits, jawab ke liye bhi aur `laps · total` ke liye bhi.

Bacha hissa dobara stall `s` se kyun shuru hota hai? Kyunki ek poore lap ke baad train wahin wapas hai jahan se chali thi. `laps` poore laps ke baad wo phir stall `s` par hai, aur agle `rem` stops `s, s + 1, ...` hain. Example 3 ke doosre sawaal se check kar sakte ho: 1 lap (stops 1 se 4), phir stops 5 aur 6 stalls 4 aur 1 hain, bilkul stops 1 aur 2 jaise.

### Brute force

Seedha tareeka hai wahi karna jo train karti hai.

```
for each question (s, k):
    answer = 0
    stall = s
    repeat k times:
        answer += v[stall]
        stall = stall + 1, or 1 if stall was n
    print answer
```

Ye saaf taur par sahi hai: ye theek wahi stalls jodta hai jahan train rukti hai, order me, har visit ginte hue.

Ye kitna slow hai? Ek sawaal `k` steps leta hai, aur `k` 10^9 ho sakta hai. Akele ye C++ me lagbhag 1 second hai. Itne bade 3 · 10^4 sawaalon ke saath total lagbhag 3 · 10^4 · 10^9 = 3 · 10^13 steps hai, jo 1 second dene wale judge ke liye ghanton ka kaam hai. Hamari machine par C++ walk ek hi bade test par 3 second se zyada le gaya, aur judge use rok deta hai.

Ek tez brute force pehla observation use karta hai par prefix array nahi: `laps · total` jodo, phir bache hisse ke sirf `rem` stops chalo. Ye har sawaal O(n) leta hai, kyunki `rem < n`. `n = 5 · 10^4` aur `q = 3 · 10^4` ke saath worst case me ye lagbhag 1.5 · 10^9 steps hai. C++ me 1 second ke liye ye bhi slow hai, par chhote tests ke liye achha checker hai, aur hamara `brute.py` theek yahi karta hai.

Hum kaunse dabbe me pahunch sakte hain? Input me `n + 2q` numbers hain, to O(n + q) se behtar nahi ho sakta: har value aur har sawaal padhna hi padega. O(n · q) aur O(n + q) ke beech aam auzaar ye hain:

- **O((n + q) log n):** sort ya binary search. Yahan kuch bhi order ke baare me nahi, to sort karne ko kuch nahi.
- **O(n + q):** ek baar O(n) kaam, phir har sawaal O(1). Iske liye values se bani ek table chahiye jo "stalls ki ek run ke paise" O(1) me bataye.

Doosra dabba theek wahi hai jo is chapter ne sikhaya: **prefix sum array** kisi bhi range ka jod O(1) me deta hai. Naya bas itna hai ki hamara range ek ring par hai.

> **Note:** Jab ek hi fixed array par sawaal baar-baar aayein, to socho "ek baar preprocess, har sawaal jaldi". Time limit O(n + q) ya O((n + q) log n) ke liye rakhi jaati hai, O(n · q) ke liye kabhi nahi.

### Optimal

**Step 1: prefix array.** Maano `pre[0] = 0` aur `i = 1..n` ke liye `pre[i] = pre[i - 1] + v[i]`. Tab `pre[i]` stalls 1 se `i` tak ke paise hain, aur stalls `l` se `r` (`l ≤ r`) ke paise `pre[r] - pre[l - 1]` hain. `pre[n]` poore ring ke paise hain, hamara `total`.

Values `4 0 7 2 5` ke liye milta hai:

```
i      0  1  2  3   4   5
v[i]   -  4  0  7   2   5
pre[i] 0  4  4  11  13  18
```

**Step 2: `k` ko todo.** `laps = k / n`, `rem = k % n`. Poore laps `laps · pre[n]` laate hain.

**Step 3: bacha hissa.** Bacha hissa `rem` stalls `s, s + 1, ...` hai. Agar ring ko ek lambi seedhi line maan lein, to inme aakhri `e = s + rem - 1` hai. Do case:

- **`e ≤ n`:** bacha hissa wrap nahi hota. Ye range `s..e` hai, to `part = pre[e] - pre[s - 1]`.
- **`e > n`:** bacha hissa wrap hota hai. Ye stalls `s..n` aur phir stalls `1..e - n` hai. To `part = (pre[n] - pre[s - 1]) + pre[e - n]`.

**Step 4:** `answer = laps · pre[n] + part`.

Chalo Example 1 ke 3 sawaal haath se chalate hain, `pre = 0 4 4 11 13 18` ke saath:

- `(2, 3)`: `laps = 3 / 5 = 0`, `rem = 3`, `e = 2 + 3 - 1 = 4 ≤ 5`. `part = pre[4] - pre[1] = 13 - 4 = 9`. Jawab `0 · 18 + 9 = 9`.
- `(4, 4)`: `laps = 0`, `rem = 4`, `e = 4 + 4 - 1 = 7 > 5`. `part = (pre[5] - pre[3]) + pre[7 - 5] = (18 - 11) + 4 = 11`. Jawab 11.
- `(3, 12)`: `laps = 12 / 5 = 2`, `rem = 2`, `e = 3 + 2 - 1 = 4 ≤ 5`. `part = pre[4] - pre[2] = 13 - 4 = 9`. Jawab `2 · 18 + 9 = 45`.

Saare 3 expected output se milte hain. Aur Example 3: `3 1 4 1` par `(3, 8)` ke liye `laps = 2`, `rem = 0`, `e = 3 + 0 - 1 = 2 ≤ 4`, `part = pre[2] - pre[2] = 0`, jawab `2 · 9 = 18`. `(4, 6)` ke liye `laps = 1`, `rem = 2`, `e = 5 > 4`, `part = (pre[4] - pre[3]) + pre[1] = (9 - 8) + 3 = 4`, jawab `9 + 4 = 13`. Dono milte hain.

Dekho `rem = 0` par kya hua: `e = s - 1`, jo `s` se chhota hai, aur `pre[s - 1] - pre[s - 1] = 0`. Formula apne aap 0 deta hai, koi special case nahi. Aur jab `s = 1` aur `rem = 0`, to `e = 0` aur hum `pre[0]` padhte hain, jo maujood hai kyunki prefix array 0 se shuru kiya tha. Extra `pre[0] = 0` slot rakhne ki ye ek wajah hai.

**`e - n` hamesha asli index kyun hai?** `rem ≤ n - 1` aur `s ≤ n`, to `e = s + rem - 1 ≤ 2n - 2`, aur `e - n ≤ n - 2`. Wrap case me `e > n`, to `e - n ≥ 1`. To `pre[e - n]` hamesha array ke andar hai. Ek baar extreme case check karna achha hai: `s = n`, `rem = n - 1` se `e = 2n - 2` milta hai, to bacha hissa stall `n` aur phir stalls `1..n - 2` hai. Ye `n - 1` stalls hain, theek `rem`. Badhiya.

**Ye sahi kyun hai?** Lagaatar koi bhi `n` stops har stall ko ek baar visit karte hain, to pehle `laps · n` stops theek `laps · total` laate hain, aur train ko phir stall `s` ke saamne chhodte hain. Aakhri `rem` stops stalls `s, s + 1, ...` hain ghoomte hue, `rem < n`, to har stall zyada se zyada ek baar. Agar wo `n + 1` se neeche rahein to range `s..e` hain; warna `s..n` ke baad `1..e - n`. Prefix array har range theek deta hai. Dono hisse jodne se saare `k` stops ke paise milte hain.

**Doubled-array wala tareeka.** 2 cases se bachne ka ek aur saaf tareeka hai values ko do baar likhna: `w = v[1..n], v[1..n]`, `2n` stalls ki ek line, aur `w` ka prefix array banana. Tab bacha hissa hamesha `w` ka seedha range `s..e` hai, kyunki `e ≤ 2n - 2`. To `part = preW[e] - preW[s - 1]`. Isme do guna memory lagti hai aur `if` hat jaata hai. Dono tareeke theek hain. Reference me hum `if` rakhte hain, kyunki wo saaf dikhata hai ki wrap kya hai, par doubled array kisi bhi "ring par range" sawaal ke liye yaad rakhne layak trick hai.

Ab lalchaane wale galat raaste. Har ek asli program hai jo log likhte hain, aur har ek hamare tests pakadte hain.

**Galat raasta 1: laps bhool jaana.** "Train waise bhi unhi stalls par khatam hoti hai, to `k % n` use kar leta hoon." Ye sirf bache hisse ke paise deta hai. **Lekin ye galat jawab hai!** Example 1 ke teesre sawaal par ye 45 ki jagah 9 print karta hai. `k % n` batata hai ki train *kahan* khatam hoti hai, ye nahi ki raaste me *kitna* ikattha kiya. Seekh: **`k % n` position rakhta hai aur ginti phenk deta hai. Jab ginti maayne rakhe, to `k / n` bhi rakho.**

**Galat raasta 2: aakhri stall `%` se nikaalna, aur "`s` se chhota" ko wrap maanna.** `e = (s + rem - 1) % n` likhna natural lagta hai taaki `e` hamesha asli stall number ho, jahan 0 ka matlab stall `n`. Phir: agar `e ≥ s` to wrap nahi hua, warna wrap hua aur `part = pre[n] - pre[s - 1] + pre[e]`. Ye kai tests me chal jaata hai, tab bhi jab bacha hissa theek stall `n` par khatam ho (tab `e = 0` aur wrap formula `pre[0] = 0` jodta hai). **Par `rem = 0` par ye toot jaata hai.** Tab `e = s - 1`, jo `s` se chhota hai, to code sochta hai ki bacha hissa poora ghoom kar wrap hua aur `pre[n] - pre[s - 1] + pre[s - 1] = pre[n]` jodta hai: ek poora extra lap. Example 3 ka pehla sawaal `(3, 8)` 18 ki jagah 27 print karta hai, aur `k = 0` 0 ki jagah `total` print karta hai. Seekh: **khaali range khaali hi rehni chahiye. Jab bhi wrap likho, `rem = 0` (aur `k = 0`) test karo.**

> **Note:** Wrap-around formula ke 3 case hain jo sab test hone chahiye: range andar rehti hai, range theek `n` par khatam hoti hai, aur range `n` paar karti hai. Khaali range ke liye chautha jodo. Zyaadatar wrap bugs aakhri 2 me chhupe hote hain.

**Galat raasta 3: `laps · total` ke liye `int`.** Java me `int laps = k / n; int total = ...; long answer = laps * total + part;` safe lagta hai, kyunki nateeja `long` me jaata hai. **Par `laps * total` pehle `int * int` ki tarah calculate hota hai, aur Java ke use `long` me badalne se pehle hi wrap ho jaata hai.** Sample 2 me `laps = 10^9` aur `total = 10^4` hai: asli product 10^13 hai, aur `int` product ek bematlab number. Kisi badi samasya me akela `total` bhi `int` paar kar sakta hai (10^9 ke 5 · 10^4 stalls 5 · 10^13 honge). Seekh: **multiply karne se pehle variables ko `long` banao (ya ek taraf cast karo, `(long) laps * total`), baad me nahi.** C++ me bhi `long long` me assign kiye `int * int` ka yahi jaal hai.

**Galat raasta 4: walk.** Ye sahi hai, aur kai log pehla program yahi likhte hain. Ye time par marta hai, jaisa humne hisaab lagaya: 3 · 10^13 steps tak.

Plan pseudocode me:

```
pre[0] = 0
for i = 1..n: pre[i] = pre[i - 1] + v[i]
total = pre[n]
for each question (s, k):
    laps = k / n; rem = k % n
    e = s + rem - 1
    if e <= n: part = pre[e] - pre[s - 1]
    else:      part = pre[n] - pre[s - 1] + pre[e - n]
    print laps * total + part        (64-bit)
```

**C++:**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + v[i];
long long total = pre[n];
for (each question s, k) {
    long long laps = k / n, rem = k % n;
    long long e = s + rem - 1, part;
    if (e <= n) part = pre[e] - pre[s - 1];
    else part = pre[n] - pre[s - 1] + pre[e - n];
    cout << laps * total + part << '\n';
}
```

**Java:**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + v[i];
long total = pre[n];
for (each question s, k) {
    long laps = k / n, rem = k % n;
    int e = (int) (s + rem - 1);
    long part;
    if (e <= n) part = pre[e] - pre[s - 1];
    else part = pre[n] - pre[s - 1] + pre[e - n];
    out.append(laps * total + part).append('\n');
}
```

Dono me `laps` aur `total` multiply hote waqt pehle se 64-bit hain, to jawab tak ke raaste me kahin `int * int` nahi. Java me `e` zyada se zyada `2n - 2 < 10^5` hai, to ye `int` me aata hai aur seedhe array index ki tarah use ho sakta hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya prefix array me `n + 1` slots hain, `pre[0] = 0` ke saath?
- Kya `pre` `i = 1` se `i = n` tak (dono shaamil) bana hai, taaki `pre[n]` poora ring ho?
- Kya `laps`, `total`, `part` aur jawab sab 64-bit hain, kisi bhi multiplication se pehle?
- Kya `e = s + rem - 1` hai (pehla stop khud `s` hai), `s + rem` nahi?
- Kya wrap test `e <= n` hai, taaki theek stall `n` par khatam hone wala hissa seedhi branch le?
- Kya `rem = 0` `part = 0` deta hai, aur kya `k = 0` 0 print karta hai?
- Kya input tez padha jaata hai (3 · 10^4 sawaal) aur output ek buffer me banta hai?

[[code-tabs]]

C++ aur Java references kadam-kadam milte hain: ek pass me `pre` banao, phir har sawaal me `k` todo, `e` nikaalo, 1 ya 2 range sums lo, aur print karo. Java chhoti `In` class (`BufferedReader` plus `StringTokenizer`) se padhta hai, kyunki 10^5 numbers ke liye `Scanner` bahut slow hai. JavaScript yahan saade numbers use kar sakta hai: sabse bada jawab, 10^13, 2^53 se bahut neeche hai, jahan doubles exact rehna band karte hain. C reference `%lld` se print karta hai.

> **Note:** Dekho code kitna chhota hai. Asli kaam observations me tha: "lagaatar koi bhi `n` stops ek poora lap hain", aur "bacha hissa ring par ek range hai". Ek baar ye likh liye, to code 10 lines ka hai.

## Jaancho aur seekho

Chalo reference ko sample 1 par chalate hain: values `4 0 7 2 5` aur sawaal `(2, 3)`, `(4, 4)` aur `(3, 12)`. Hum prefix array bante hue dekhte hain, phir har sawaal ko laps aur bache hisse me bant-te hue.

[[visual:ring-track-dry-run]]

Prefix array `0 4 4 11 13 18` hai. Pehle sawaal ko na lap chahiye na wrap. Doosra wrap hota hai, aur uske 2 hisse 18 - 11 = 7 aur 4 hain. Teesre me 2 laps aur ek chhota bacha hissa hai. Output 9, 11 aur 45 hai.

**Time complexity:** `pre` banana O(n) hai, aur har sawaal O(1): 2 divisions, 1 comparison aur zyada se zyada 3 array reads. Kul O(n + q). `n = 5 · 10^4` aur `q = 3 · 10^4` ke liye ye 10^5 steps se kam hai, limit ke bahut andar. Input padhna sabse slow hissa hai.

**Space complexity:** prefix array ke liye O(n) (doubled array ke saath O(2n)).

Dilchasp observations:

- **Ring ek bahut badi ginti ko chhoti bana deta hai.** Lagaatar koi bhi `n` stops ek poora lap hain, to `k` stops `k / n` laps aur `k % n` stops ban jaate hain, aur doosra number hamesha `n` se neeche hai.
- **`k / n` aur `k % n` ek jodi hain.** Quotient laps ginta hai, remainder batata hai walk kahan khatam hoti hai. Kisi ek ko chhodna bug hai.
- **Ring par ek range line par zyada se zyada 2 ranges hai.** Ya doubled line par 1 range. Yahi trick "circular window ka jod" aur "circular subarray" sawaalon me chalti hai.
- **`pre[0] = 0` special cases hata deta hai.** Isse `s = 1` aur `rem = 0` baaki sab jaise hi formula se chal jaate hain.
- **Jawab ka type limits tay karti hain, values nahi.** Har value 2 bytes me aati hai, par jawab ko 8 chahiye.

Humne kaise test kiya:

- Brute force (laps plus stall-dar-stall bacha hissa) ne har chhota test check kiya.
- Jin tests me har `k` `n` ka multiple hai, `k = 0` samet, wo "`rem = 0` wrap jaisa dikhta hai" bug pakadte hain.
- Jin tests me bacha hissa stall `n` paar karta hai, theek stall `n` par khatam hota hai, ya stall `n` se shuru hota hai, wo wrap ke off-by-one bugs pakadte hain.
- 1 ya 3 stalls, 10^4 ke paas values aur 10^9 ke paas `k` wale tests `laps · total` me `int` pakadte hain; sabse bada jawab, 10^13, output tests me aata hai.
- 3 · 10^4 sawaal aur 10^9 ke paas `k` wale tests walk ko ghanton chalaate hain.
- 1 aur 2 stalls ke rings, aur jahan har value 0 hai aise rings, sabse chhote cases check karte hain.

Aam galtiyan:

- Sirf `k % n` use karna aur laps kho dena.
- Walk ko `s` ki jagah stall `s + 1` se shuru karna.
- Wrap aise likhna ki khaali bacha hissa poora lap ban jaaye.
- 2 `int` multiply karke nateeja 64-bit variable me rakhna.
- `pre` ko `n + 1` ki jagah `n` slots se banana, taaki `s = 1` par `pre[s - 1]` array ke bahar padhe.
- Stops ek-ek karke chalna.

Is chapter ke related problems: `rainfall-range-totals` (seedha range sum `pre[r] - pre[l - 1]`), `over-runs-zero-based` (wahi idea 0-based indexes ke saath, jahan off-by-one khisak jaata hai) aur `stock-days-queries` (ek prefix array par aur range sawaal).

Interview follow-ups:

- **Agar train anticlockwise chale to?** Tab stops `s, s - 1, ..., 1, n, n - 1, ...` hain. Laps wala hissa nahi badalta. Bacha hissa range `s - rem + 1..s` hai, jo 1 ke neeche wrap hota hai. Array ulta karke `s` ko `n + 1 - s` par bhi map kar sakte ho.
- **Agar stall `i` ka maalik sawaalon ke beech `v[i]` badle to?** Tab prefix array dobara banana padega, har badlaav par O(n). Fenwick tree (binary indexed tree) updates aur range sums dono O(log n) me deta hai; ye course me aage aata hai.
- **Agar sawaal ho "kitne stops tak train kam se kam `X` rupaye ikattha kar leti hai"?** Pehle poore laps lo: `X / total` laps (agar `total > 0`). Phir sabse chhote bache hisse ke liye doubled line ke prefix array par binary search. `total = 0` aur `X > 0` ke saath ye kabhi nahi hota.
- **Agar `k` 10^18 tak ho sakta hai to?** Tab `laps · total` 10^22 tak pahunch sakta hai, jo 64 bits me nahi aata. 128-bit integers chahiye (GCC C++ me `__int128`, Java me `BigInteger`), ya kisi number ke modulo me jawab.
- **Agar stalls sirf pehli visit par paise dein to?** Tab `k ≥ n` hote hi jawab `total` hai, aur `k < n` par ring ka seedha range. Laps formula se gayab ho jaate hain.

**Revision card:** `pre[i] = pre[i - 1] + v[i]` with `pre[0] = 0`; `laps = k / n`, `rem = k % n`; `e = s + rem - 1`; agar `e ≤ n` to `part = pre[e] - pre[s - 1]`, warna `pre[n] - pre[s - 1] + pre[e - n]`; jawab `laps · pre[n] + part` 64 bits me; O(n + q). Jaal: khoye laps, `rem = 0` ko wrap maanna, `int * int`, k-step walk.

**Ring par walk ko poore laps aur ek chhote bache hisse me todo: laps ek multiplication hain, aur bacha hissa ek ya do prefix sums.**
