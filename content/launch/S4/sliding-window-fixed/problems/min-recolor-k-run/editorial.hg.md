## Samasya

**`n` takhton ki ek fence di hai, har takhta neela (`B`) ya safed (`W`), aur ek length `k`. Sabse kam kitne safed takhte neele rangne padenge taaki koi `k` lagaatar takhte saare neele ho jaayein?**

```
Input:
10 4
WBWWBBWBBW

Output:
1
```

Banner 4 lagaatar takhte dhakta hai. Takhte 5 se 8 `BBWB` hain: sirf takhta 7 safed hai, to 1 repaint kaafi hai. 4 takhton ka koi daur pehle se poora neela nahi hai, to jawab 0 nahi ho sakta. Hum 1 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle kahani ko ek ginti wale sawaal me badalte hain.

Banner **theek `k` lagaatar takhton** par baithta hai. Raju sirf banner ke peeche ke takhte rangta hai, aur unme se bhi sirf safed wale: neela takhta pehle se theek hai, aur banner ke bahar ka takhta maayne nahi rakhta. To agar banner ki jagah tay kar di, to repaints ki ginti hai **un `k` takhton me `W` ki ginti**. Na zyada, na kam.

Isse poori samasya ye ban jaati hai: **`k` takhton ke saare daur me se wo dhoondho jisme sabse kam `W` hain, aur wo ginti print karo.**

Kitne daur hain? 0-based indices ke saath, index `start` se shuru hone wala daur `start, start + 1, ..., start + k - 1` ko dhakta hai. Uska aakhri index zyada se zyada `n - 1` ho sakta hai, to `start ≤ n - k`. Shuruaatein `0, 1, ..., n - k` hain, yaani **`n - k + 1` daur**. Example me `10 - 4 + 1 = 7`.

2 siron par check karo, kyunki off-by-one bugs wahin rehte hain. `k = n` par `n - n + 1 = 1` daur hai, poori fence. `k = 1` par `n` daur hain, har ek me 1 takhta. Dono theek lagte hain.

Is chapter me hum window ko aksar uske **aakhri** index `i` se bulayenge, pehle se nahi. `i` par khatam hone wali window `i - k + 1 .. i` hai. Pehli poori window `i = k - 1` par khatam hoti hai, aur aakhri `i = n - 1` par. Wahi `n - k + 1` windows, doosri taraf se gini hui.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, s -> for every window of k planks: count its W -> keep the smallest -> print it
```

> **Note:** Code se pehle kahani ko ek ginti me badlo. Yahan "banner ke liye repaints" theek "window me safed takhte" hai. Ye dikh gaya, to samasya ek standard fixed-window ginti hai.

### Input ke baare me sawaal

- Kitne takhte? **1 se 2 · 10^5 tak.**
- Banner kitna lamba? **1 se `n` tak.** `k = n` allowed hai: tab banner poori fence dhakta hai.
- Kaunse letters aa sakte hain? **Sirf `B` aur `W`.** Fence 1 string ki tarah aati hai, bina spaces ke.
- Kya jawab 0 ho sakta hai? **Haan,** agar koi daur pehle se poora neela hai.
- Kya jawab `k` ho sakta hai? **Haan,** agar har daur poora safed hai, jaise sirf `W` wali fence.

### Output ke baare me sawaal

- Kya banner ki jagah print karni hai? **Nahi.** Sirf repaints ki ginti.
- Kya 2 daur tie ho sakte hain? **Haan,** aur fark nahi padta, kyunki hum sirf ginti print karte hain.
- Jawab kitna bada ho sakta hai? **Zyada se zyada `k ≤ 2 · 10^5`.** Normal `int` kaafi hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 10, k = 4`, fence `WBWWBBWBBW` → `1`.

**Kyun ye example?** Isme 7 windows hain alag alag ginti ke saath, sabse acchi ginti beech me aati hai, aur do baar aati hai. Ye itna chhota hai ki aankh se check ho jaaye.

**Example 2:** `n = 7, k = 3`, fence `WBWWWBB` → `1`.

**Kyun ye example?** Windows me 2, 2, 3, 2 aur 1 safed takhte hain. Akeli sabse acchi window bilkul aakhri hai, takhte 5 se 7. Jo loop 1 window pehle ruk jaata hai wo 2 print karta hai.

**Example 3:** `n = 4, k = 4`, fence `WWWW` → `4`.

**Kyun ye example?** `k = n`, to theek 1 window hai, poori fence, aur har takhta safed hai. Jawab `k` ke barabar hai. Ye check karta hai ki pehli window sahi gini jaati hai, tab bhi jab slide bilkul nahi hoti.

Chalo Example 1 par index 0 se shuru karte hain aur har window haath se ginte hain. Fence apne indices ke saath:

```
index: 0 1 2 3 4 5 6 7 8 9
plank: W B W W B B W B B W
```

- Window `0..3` = `WBWW`: 3 safed.
- Window `1..4` = `BWWB`: 2 safed.
- Window `2..5` = `WWBB`: 2 safed.
- Window `3..6` = `WBBW`: 2 safed.
- Window `4..7` = `BBWB`: 1 safed.
- Window `5..8` = `BWBB`: 1 safed.
- Window `6..9` = `WBBW`: 2 safed.

Sabse chhoti ginti 1 hai. Yahi shabdon me brute force hai: har window ke liye uske `W` gino, sabse chhota rakho.

Observations:

- **Window ke repaints = uske `W` ki ginti.** `B` takhton ka koi kharcha nahi.
- **`n - k + 1` windows hain,** aur sabse acchi kahin bhi ho sakti hai: pehli, beech wali ya aakhri.
- **2 padosi windows `k - 1` takhte share karti hain.** Windows `0..3` aur `1..4` indices 1, 2 aur 3 share karti hain. Sirf index 0 bahar jaata hai aur index 4 andar aata hai.
- **To ginti har kadam par zyada se zyada 1 badalti hai.** Agar `W` andar aaye to 1 badhti hai, agar `W` bahar jaaye to 1 ghatti hai, aur agar dono ya koi nahi `W` hai to waisi hi rehti hai.

### Brute force

Seedha tareeka har window ko shuru se ginta hai.

```
best = k
for start = 0 to n - k:
    w = 0
    for j = start to start + k - 1:
        if s[j] == 'W': w = w + 1
    best = min(best, w)
print best
```

`best` ko `k` se shuru karna safe hai, kyunki kisi window me `k` se zyada safed takhte nahi ho sakte. Ye saaf taur par sahi hai: ye har window dekhta hai aur uska har takhta ginta hai.

Ye kitna dheema hai? Ye `n - k + 1` windows karta hai, har ek me `k` checks, to `(n - k + 1) · k` checks. `k = 1` par ye `n` hai, bahut chhota. `k = n` par bhi `n` hai, `n` takhton ki 1 window. Sabse bura beech me hai, `k = n / 2` ke paas: lagbhag `n^2 / 4`. `n = 2 · 10^5` ke liye ye **10^10 checks** hai. Computer ek second me lagbhag 10^8 se 10^9 simple kadam karta hai, to isme kai second lagenge. Hamare tests theek yahi case use karte hain, aur Java me brute force wahan time se bahar ho jaata hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** `(n - k + 1) · k` jaise kharche me dheema case `k = 1` ya `k = n` nahi, balki `n / 2` ke paas wala `k` hai. Window solution ki speed test karo to wahi `k` aazmao.

### Optimal

Observations se barbaadi saaf hai: windows `0..3` aur `1..4` 3 takhte share karti hain, aur hum un 3 takhton ko phir ginte hain. Iske bajaye, **ginti rakho aur use theek karo** jaise window khiskti hai.

Maan lo `w` us window me `W` ki ginti hai jo index `i - 1` par khatam hoti hai, yaani `i - k .. i - 1`. Agli window `i` par khatam hoti hai, yaani `i - k + 1 .. i`. Purani se tulna karo:

- index `i` **andar aata hai**: agar `s[i]` `W` hai, to `w` 1 badhta hai;
- index `i - k` **bahar jaata hai**: agar `s[i - k]` `W` hai, to `w` 1 ghatta hai;
- beech ka har index wahin rehta hai, to aur kuch nahi badalta.

Yahi is chapter ki poori trick hai: **ek andar, ek bahar**. Har kadam 2 checks ka hai, `k` chahe kitna bhi bada ho.

To plan ye hai:

1. Pehli window, indices `0 .. k - 1`, ke `W` gino. Ye `k` checks hai, ek baar.
2. `best = w` set karo.
3. `i = k` se `n - 1` tak: `s[i]` jodo, `s[i - k]` hatao, aur `best = min(best, w)` set karo.

Bharosa karne se pehle index ka hisaab check karte hain. Jab `i = k`, bahar jaane wala takhta `i - k = 0` hai, bilkul pehla takhta. Sahi: window `0..k-1` se `1..k` par khiskti hai. Jab `i = n - 1`, window `n - k .. n - 1` hai, aakhri window. To loop pehli ke baad ki saari windows dekhta hai, `n - k` windows, aur pehli ko milakar `n - k + 1`. Ginti mel khaati hai.

Chalo Example 1 ko slide ke saath chalte hain. Pehli window `0..3` = `WBWW` me `w = 3`, to `best = 3`.

- `i = 4`: `s[4] = B` andar (+0), `s[0] = W` bahar (−1). `w = 2`, window `1..4`. Kam hai, to `best = 2`.
- `i = 5`: `s[5] = B` andar (+0), `s[1] = B` bahar (−0). `w = 2`, window `2..5`.
- `i = 6`: `s[6] = W` andar (+1), `s[2] = W` bahar (−1). `w = 2`, window `3..6`.
- `i = 7`: `s[7] = B` andar (+0), `s[3] = W` bahar (−1). `w = 1`, window `4..7`. Kam hai, to `best = 1`.
- `i = 8`: `s[8] = B` andar (+0), `s[4] = B` bahar (−0). `w = 1`, window `5..8`.
- `i = 9`: `s[9] = W` andar (+1), `s[5] = B` bahar (−0). `w = 2`, window `6..9`.

Hum 1 print karte hain. Ginti 3, 2, 2, 2, 1, 1, 2 upar ki haath wali ginti se mel khaati hai, aur yahi sabse accha saboot hai ki slide sahi hai.

**Ye sahi kyun hai?** Loop se pehle `w` window `0..k-1` ki ginti hai, seedhe gin kar. Agar `w` `i - 1` par khatam hone wali window ke liye sahi hai, to `s[i]` jodne aur `s[i - k]` hatane ke baad wo `i` par khatam hone wali window ke liye sahi hai, kyunki un 2 windows me theek wahi 2 takhte alag hain. To `w` har window ke liye sahi hai, aur `best` un sabka sabse chhota hai.

Ab lalchaane wale galat mod.

Pehla hai **galat letter ginna**. "Hume neele takhte chahiye, to `B` ginte hain" sunne me natural lagta hai. **Par ye galat jawab deta hai!** Window ka kharcha un takhton ki ginti hai jo Raju ko rangne hain, aur wo safed wale hain. Example 2 par window `WWW`, takhte 3 se 5, me 0 neele takhte hain, to "sabse kam neele" 0 print karta hai. Par us window ko 3 repaints chahiye, aur sahi jawab 1 hai. Neele gin kar `k - maxBlue` print karna sahi hota, par "sabse kam neele" sahi nahi. Seekh: kya ginna hai ye chunne se pehle likho ki jawab ki ek unit ka kharcha kya hai.

Doosra galat mod hai **sirf pehli window dekhna**. Learner padhta hai "banner `k` lagaatar takhte dhakta hai" aur use left sire par soch leta hai. Example 1 par pehli window ko 3 repaints chahiye, par takhte 5 se 8 ko 1. Banner kahin bhi ja sakta hai.

Teesra hai **loop ki seema**. `for (i = k; i < n - 1; i++)` likhna `i = n - 1` se pehle ruk jaata hai, to aakhri takhte par khatam hone wali window kabhi nahi gini jaati. Example 2 par wahi akeli window hai jisme 1 safed takhta hai, aur chhota loop 2 print karta hai. `k = n - 1` se check karo: 2 windows hain, aur loop theek ek baar chalna chahiye.

> **Note:** Sliding loop me `i` wo index hai jo andar aata hai, aur wo `k` se `n - 1` tak chalta hai, dono shaamil. Bahar jaane wala index hamesha `i - k` hai. Agar is chapter ki ek hi line yaad rakhni ho, to ye jodi yaad rakho.

**C++: pehli window gino, phir slide karo.**

```cpp
int w = 0;
for (int i = 0; i < k; i++)
    if (s[i] == 'W') w++;
int best = w;
for (int i = k; i < n; i++) {
    w += (s[i] == 'W') - (s[i - k] == 'W');
    if (w < best) best = w;
}
cout << best << "\n";
```

C++ me `s[i] == 'W'` jaisa comparison ek `bool` hai, aur arithmetic me wo 1 ya 0 ban jaata hai. To 1 line andar aane wala takhta jodti hai aur bahar jaane wala hatati hai.

**Java: wahi, `charAt` aur ek chhote `? :` ke saath.**

```java
int w = 0;
for (int i = 0; i < k; i++)
    if (s.charAt(i) == 'W') w++;
int best = w;
for (int i = k; i < n; i++) {
    w += (s.charAt(i) == 'W' ? 1 : 0) - (s.charAt(i - k) == 'W' ? 1 : 0);
    if (w < best) best = w;
}
System.out.println(best);
```

Java `boolean` ko number me nahi badalta, isliye hum `? 1 : 0` likhte hain. Fence ko `in.next()` se padho, jo poori string 1 token ki tarah deta hai.

## Code likho

Agar slide saaf hai, to code chhota hai. Pehle sanity checks:

- Kya hum `W` gin rahe hain, jin takhton ka repaint lagta hai, `B` nahi?
- Kya pehli window `0 .. k - 1` hai, loop se pehle gini hui?
- Kya `best` pehli window ki ginti se shuru hota hai?
- Kya slide loop `i` ko `k` se `n - 1` tak chalata hai, dono shaamil?
- Kya bahar jaane wala takhta `s[i - k]` hai, `s[i - k + 1]` nahi?
- `k = n` par kya program phir bhi pehli window ki ginti print karta hai?

[[code-tabs]]

Saare 5 programs pehli window seedhe ginte hain, phir 1 pass karte hain jo andar aane wala takhta jodta hai aur bahar jaane wala hatata hai, aur sabse chhoti ginti rakhte hain. Python aur C++ is baat ka fayda uthate hain ki comparison 1 ya 0 hai; Java aur JavaScript `? 1 : 0` use karte hain. Har value aaraam se 32-bit `int` me aati hai, kyunki ginti zyada se zyada `k` hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki ginti har kadam par zyada se zyada 1 badalti hai.

[[visual:banner-slide-dry-run]]

Pehli window me 3 safed takhte hain. Slide 2, 2, 2, 1, 1 aur 2 deti hai. Best pehli slide par 2 par girta hai aur takhte 5 se 8 aane par 1 par, phir kuch chhota nahi aata.

**Time complexity:** O(n). Pehli window `k` checks leti hai, aur `n - k` slides me se har ek 2. `n = 2 · 10^5` ke liye ye 4 · 10^5 kadam se kam hai, jabki `k = n / 2` par brute force 10^10.

**Space complexity:** Input string ke alawa O(1): bas `w` aur `best`.

Dilchasp observations:

- **Kahani ka kharcha aksar ek seedhi ginti chhupata hai.** Repaints safed takhte hain; ye dikh gaya to samasya ek window ginti hai.
- **Ginti har slide par zyada se zyada 1 badalti hai.** Sirf 2 takhte badalte hain, to sirf 2 checks chahiye.
- **Window ka aakhri index `i` `k - 1` se `n - 1` tak chalta hai.** Pehli seedhe gini jaati hai, baaki slide se.
- **Brute force `n / 2` ke paas wale `k` par sabse dheema hai.** Tests wahin dabaav daalte hain.
- **`k = n` sabse aasaan seema test hai.** 1 window hai aur koi slide nahi.

Humne kaise test kiya:

- Brute force ne, har window gin kar, har chhota test check kiya.
- Jin tests me akeli sabse acchi window aakhri hai, wo `n - 2` par rukne wala loop pakadte hain.
- Jin tests me sabse acchi window pehli nahi hai, wo sirf pehli window dekhne wala solution pakadte hain.
- Kam neele takhton wale tests, jahan "sabse kam `B`" aur "sabse kam `W`" alag hain, galat letter ginna pakadte hain.
- `k = n`, saare `W` aur saare `B` wale tests 2 chhor ke jawab check karte hain, `k` aur 0.
- `n = 2 · 10^5` aur `n / 2` ke paas `k` wale tests brute force se lagbhag 10^10 checks karwate hain.

Aam galtiyan:

- `W` ke bajaye `B` ginna.
- Sirf pehli window dekhna.
- Slide loop ko `i < n - 1` par rok dena.
- `s[i - k]` ke bajaye `s[i - k + 1]` hatana, jo ek aisa takhta hatata hai jo abhi andar hai.
- `best` ko 0 se shuru karna, jo poori neeli window ke alawa har asli ginti se chhota hai.
- Har window dobara ginna, O(n · k).

Is chapter ke related problems: `vowel-rich-window` (wahi slide, vowels gin kar sabse badi ginti rakhna), `window-sums-printout` (wahi slide sums ke saath, har window print karna), aur `first-negative-each-window` (aisi window jise ginti se thoda zyada chahiye).

Interview follow-ups:

- **Agar Raju neele takhte safed bhi rang sake, aur banner ko saare safed chahiye?** `B` gino; slide wahi hai.
- **Agar banner kam se kam `k` ki koi bhi length ho sakta hai?** Lambi windows ko apne andar ki sabse acchi `k`-window se kam repaints kabhi nahi lagte, to jawab nahi badalta.
- **Agar banner ki jagah bhi print karni ho?** Sabse acchi window ka index rakho, `<` use karke taaki pehli sabse acchi window rahe.
- **Agar Raju ke paas sirf `r` repaints hain, aur hume sabse lamba poora neela daur chahiye?** Tab window ki length tay nahi hai: right sira badhao aur jab tak window me `r` se zyada safed takhte hain left sira sikodo. Ye variable-size window hai, agla chapter.
- **Agar fence ek gol ghera ho?** String ko khud ke saath jodo aur pehle `n + k - 1` letters par slide karo, ya `i % n` use karo.

**Revision card:** window ke repaints = uske `W` ki ginti; `0..k-1` gino, phir `i = k..n-1` ke liye `s[i]` jodo, `s[i - k]` hatao, minimum rakho; `n - k + 1` windows; O(n).

**Jab padosi windows 2 cheezon ke alawa sab share karti hain, to unhe dobara mat gino: 1 cheez andar aane do, 1 bahar jaane do, aur har window ka jawab O(1) me milta hai.**
