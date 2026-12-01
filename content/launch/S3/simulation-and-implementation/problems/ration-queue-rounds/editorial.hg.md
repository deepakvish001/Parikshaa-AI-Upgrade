## Samasya

**`n` log ek queue me khade hain. Person `i` ko `a_i` grams chawal chahiye. Har visit par aage wale person ko zyaada se zyaada `k` grams milte hain; agar use aur chahiye, wo queue ke peeche jaata hai, warna ghar jaata hai. Logon ke numbers us kram me print karo jisme wo ghar jaate hain.**

```
Input:
5 3
7 3 9 4 6

Output:
2 4 5 1 3
```

`k = 3` ke saath person 2 ko 3 grams chahiye aur wo 1 visit ke baad khatam hai. Persons 4 aur 5 me se har ek ko 2 visits chahiye, aur persons 1 aur 3 me se har ek ko 3 visits. Har group ke andar queue ka kram faisla karta hai.

## Samasya samjho

Kahaani: Odisha ke Kendrapara ki ration shop. Dealer Sarojini ke paas 1 scoop hai jisme `k` grams aate hain. Log counter par baari baari, 1 waqt me ek, aate hain. Jise visit ke baad bhi chawal chahiye wo queue ke peeche lag jaata hai. Hume batana hai ki pehle kaun ghar jaata hai, doosra kaun, aur aage.

Pehli nazar me ye sabse aasaan tarah ka simulation hai: ek queue, ek loop, ho gaya. Pench limits me hai. Ek zaroorat 10^9 grams ho sakti hai aur `k` 1 ho sakta hai. Tab akela 1 person 10^9 visits karta hai. Statement batata hai **kya** hota hai; wo ye vaada nahi karta ki use visit by visit karna kaafi tez hai. Ye problem isi baat ko pehchaanne ke baare me hai, aur ek aisa shortcut dhoondhne ke baare me jo theek wahi jawab de.

**Statement se checklist.**

1. Queue persons 1, 2, ..., `n` se shuru hoti hai, aage se peeche.
2. Aage wale person ko `min(k, jitna abhi chahiye)` grams milte hain.
3. Agar use abhi bhi chawal chahiye, wo queue ke **peeche** jaata hai.
4. Agar use aur kuch nahi chahiye, wo ghar jaata hai, aur hum uska number likh lete hain.
5. Queue ko aur kuch kabhi nahi badalta: na koi judta hai, na jaldi jaata hai, na aage nikalta hai.
6. Jo zaroorat `k` ka theek multiple hai wo us visit **ke saath** khatam hoti hai jo aakhri poore `k` grams deti hai. "0 grams bache" ke liye koi extra visit nahi.

Rule 6 alag se likha hai kyunki zyaadatar bugs yahin rehte hain. Agar person 1 ko 6 grams chahiye aur `k = 3`, to use 3 grams milte hain, wo peeche jaata hai, 3 aur grams milte hain, aur wo ghar jaata hai. Ye 2 visits hain, 3 nahi.

**Limits.** `n` zyaada se zyaada 8·10^4 hai, jabki `k` aur har `a_i` zyaada se zyaada 10^9 hain. Person `i` ki visits ki ginti `a_i / k` upar round karke hai. `k = 1` aur 10^9 ke paas zaroorat ke saath kul visits lagbhag 8·10^4 · 10^9 = 8·10^13 hain. 10^9 simple steps per second par bhi ye 20 ghante se zyaada lega.

> **Note:** Simulation likhne se pehle sabse buri limits ke saath uske steps gino. "Main loop kitni baar chalta hai?" Agar jawab 10^8 se bahut aage hai, to shabdik simulation sirf chhote tests ka checker hai, aur tumhe dohraaye jaane wale hisse ke upar se koodna hoga.

Hal ka dhaancha:

```
read n, k, a -> visits of each person -> sort by (visits, position) -> print the positions
```

## Hal tak pahuncho

**Shabdik simulation ki state.** Agar hum queue chalate hain, to hume queue ke har person ka number aur use abhi kitna chahiye, ye store karna hoga. Queue khud state hai. Ye aasaan aur saaf sahi hai, to hum ise apne brute force ki tarah rakhte hain.

**Example 1:** `k = 3`, zarooratein `7 3 9 4 6` → `2 4 5 1 3`.

**Kyun ye example?** Isme theek multiples (3, 9, 6) aur doosri zarooratein (7, 4) mili hain, aur ye dikhata hai ki log ek doosre se aage sirf rounds ke zariye nikalte hain. Chalo chalate hain. Visits 1 se 5 persons 1 se 5 ko ek-ek baar serve karti hain. Person 2 ko theek 3 chahiye tha: ghar. Baaki ko abhi 4, 6, 1 aur 3 chahiye, aur queue `1 3 4 5` hai. Visits 6 se 9: person 1 ko ab 1 chahiye, person 3 ko 3, person 4 ko aakhri 1 gram milta hai aur wo ghar jaata hai, person 5 ko aakhri 3 grams milte hain aur wo ghar jaata hai. Queue `1 3` hai. Visits 10 aur 11: person 1 ko aakhri gram milta hai, person 3 ko aakhri 3 grams. Kram `2 4 5 1 3` hai.

Dekho visits kaise padi. Visits 1 se 5 me har person theek ek baar serve hua. Visits 6 se 9 me queue me bacha har person theek ek baar serve hua. Phir visits 10 aur 11 me ek baar aur. Queue **rounds** me chalti hai.

**Example 2:** `k = 5`, zarooratein `9 6 12 2` → `4 1 2 3`.

**Kyun ye example?** Person 1 ko 9 grams chahiye, person 2 ko sirf 6. Dono ko 2 visits chahiye. Pehle ghar kaun jaata hai? Person 1, kyunki round 2 me person 1 abhi bhi queue me person 2 ke aage hai. Chhoti zaroorat ka matlab jaldi khatam hona nahi. Sirf visits ki ginti maayne rakhti hai, aur phir queue ka kram.

**Example 3:** `k = 10^9`, zarooratein `1000000000 1 999999999` → `1 2 3`.

**Kyun ye example?** Har zaroorat zyaada se zyaada `k` hai, to sab apni pehli visit par, queue ke kram me, ghar jaate hain. Person 1 ko theek `k` chahiye: 1 visit. Jo formula theek multiple ke liye 2 visits deta hai wo person 1 ko ant me bhej deta hai.

### Brute force

Shabdik queue:

```
queue = [(1, a_1), (2, a_2), ..., (n, a_n)]
while queue is not empty:
    (who, left) = pop the front
    left = left - min(k, left)
    if left == 0: write down who
    else: push (who, left) at the back
```

Ye line by line checklist hai, to sahi hai. Iska running time kul visits ki ginti hai, `ceil(a_i / k)` ka jod. Hamare sabse bade test par (`k = 1`, 10^9 ke paas 8·10^4 zarooratein) ye lagbhag 8·10^13 hai. Humne iska C++ version chalaya: 10 seconds ke baad bhi wo chal raha tha. Chhoti zarooraton ke saath ye perfect hai, aur hum ise apna tez solution check karne ke liye use karte hain.

### Optimal

**Step 1: har person ki visits gino.** Person `i` ko har visit par `k` grams milte hain, shayad aakhri ko chhod kar. To `v` visits ke baad use `min(a_i, v · k)` grams mil chuke hain. Wo tab khatam hai jab `v · k ≥ a_i`, to visits ki ginti aisa sabse chhota `v` hai:

```
v_i = ceil(a_i / k) = (a_i + k - 1) / k      (integer division)
```

`(a + k - 1) / k` upar round kyun karta hai? `a = q · k + r` likho jahan `0 ≤ r < k`. Agar `r = 0`, to `a + k - 1 = q · k + (k - 1)`, aur integer division `q` deta hai: theek multiples upar nahi dhakele jaate. Agar `r ≥ 1`, to `a + k - 1 = (q + 1) · k + (r - 1)`, aur kyunki `r - 1 < k`, division `q + 1` deta hai. Yahi hai "upar round karna".

Example 1 par `k = 3` ke saath check karo: `7 → 3`, `3 → 1`, `9 → 3`, `4 → 2`, `6 → 2`.

**Step 2: queue rounds me chalti hai.** Pehli `n` visits ko round 1 kaho: sab ek baar serve hote hain, aage se peeche. Phir round 2: queue me bacha har person ek baar aur serve hota hai, aur aage bhi aise hi. Kya ye hamesha sach hai? Haan. Jo person khatam nahi hua wo peeche jaata hai, baaki sab wait karne waalon ke peeche. To round 1 ke baad queue me theek adhoore log hain, shuruaat wale **usi aapsi kram me**. Koi kisi se aage nahi nikalta (rule 5), to ye har round dohraaya jaata hai.

To person `i` round `v_i` me ghar jaata hai. Aur 1 round me log apne pehle queue kram me serve hote hain, to same `v_i` wale logon me chhote number wala 1 pehle ghar jaata hai.

**Step 3: sort.** Ghar jaane ka kram hai logon ko `(v_i, i)` se sort karna. Yahi poora solution hai:

```
for i = 1 .. n: key_i = (ceil(a_i / k), i)
sort the keys
print the i of each key in order
```

**Tez solution ki state.** Ise shabdik queue se milao. Wahan state poori queue thi har bachi zaroorat ke saath, aur wo har visit par badalti thi. Yahan state har person ka 1 pair hai, `(v_i, i)`, ek baar nikala gaya aur kabhi nahi badla. Rounds ab bhi hain, par sirf key me ek number ki tarah. Humne "har visit ke baad queue kaisi dikhti hai" ko "har person kis round me jaata hai" se badal diya, aur output ko bas itna hi chahiye.

Chalo Step 2 ko Example 2 par round by round check karte hain. `k = 5` ke saath round 1 persons 1, 2, 3, 4 ko isi kram me serve karta hai. Person 4 (zaroorat 2) ghar jaata hai; baaki ko abhi 4, 1 aur 7 chahiye, aur queue `1 2 3` hai, wahi aapsi kram. Round 2 1, 2, 3 ko serve karta hai: persons 1 aur 2 ghar jaate hain, person 3 ko abhi 2 chahiye. Round 3 person 3 ko serve karta hai, jo ghar jaata hai. Rounds `2 2 3 1` hain, theek `ceil(a_i / 5)` ki values.

Ye is chapter ka "jab simulation bahut lamba ho to formula dhoondho" wala idea hai. Humne rules nahi chhode; humne saabit kiya ki wo round by round kya banate hain, aur use seedha nikala.

**Galat mod 1: phir bhi shabdik queue rakhna.** Ye har sample pass karti hai, aur jab `k` bada ho to bade tests bhi pass karti hai. **Lekin ye galat jawab deta hai!** Galat number nahi, balki koi number hi nahi: `k = 1` aur 10^9 ke paas zarooraton wale test par ise lagbhag 8·10^13 visits chahiye, aur judge ise Time Limit Exceeded se rok deta hai. Ek lalchaane wala beech ka raasta hai "har round me har person ko `k` grams do, par rounds par loop chalao". Ye phir bhi `max(v_i)` rounds hain, 10^9 tak, har ek kai logon ko chhoota hua. Sirf formula loop se bachata hai.

**Galat mod 2: `a / k + 1` visits.** Kuch log round-up ko "divide karo aur 1 jodo" likhte hain. Ye tab sahi hai jab `k` `a` ko divide na kare, aur jab kare tab 1 zyaada. Example 1 me person 5 ko `k = 3` ke saath 6 chahiye: sahi jawab 2 visits hai, galat formula 3 kehta hai. Tab person 5 person 1 ke baad ghar jaata hai, aur program `2 4 1 5 3` print karta hai. Example 3 bhi ise todta hai: person 1 ko theek `k` chahiye, use 2 visits milti hain, aur wo ant me gir jaata hai.

**Galat mod 3: zaroorat se sort karna.** Ye theek lagta hai: "jise kam chahiye, wo pehle khatam". Ye `k = 1` par sach hai, kyunki tab visits zaroorat ke barabar hain. Aam taur par ye galat hai. Example 2 me persons 1 aur 2 ko 9 aur 6 chahiye, par dono round 2 me khatam hote hain, aur person 1 queue me aage hai. Zaroorat se sort karna `4 2 1 3` print karta hai. Rounds ko `ceil(a_i / k)` se matlab hai, `a_i` se nahi.

> **Note:** "Rounds se simulate karo" tab chalta hai jab 1 round baaki items ka kram nahi badalta. Use use karne se pehle saabit karo. Yahan ye isliye sach hai kyunki peeche jaana sabka aapsi kram rakhta hai; agar log aage nikal sakte, to ye toot jaata.

**C++.** `k` aur zarooraton ko `long long` me rakho. 10^9 tak ki values ke saath `a + k - 1` zyaada se zyaada 2·10^9 - 1 hai, jo abhi bhi `int` me fit hota hai (limit 2147483647 hai), par kinare ke paas jaane ki koi wajah nahi. `(visits, position)` ke saath `vector<pair<long long, int>>` aur `sort` use karo; pairs pehle element se compare hote hain, phir doosre se, jo theek hamara kram hai. Ek chhota lambda `visits(need)` formula ko 1 jagah rakhta hai. Output 1 `string` me banao.

**Java.** Comparator ke saath objects sort karna primitives sort karne se dheema hai. Hamara reference dono hisson ko 1 `long` me pack karta hai: `key = visits << 20 | position`. Positions 2^20 se kam hain (wo 1048576 hai, 8·10^4 se zyaada), aur visits zyaada se zyaada 10^9 hain, to key aaraam se fit hoti hai. Tab `long[]` par `Arrays.sort` pehle visits se aur phir position se sort karta hai. Input `DataInputStream` aur `readLong` helper se padho.

## Code likho

Type karne se pehle check karo:

- Kya round-up `(a + k - 1) / k` hai, aur kya ye `a = k` ke liye 1 deta hai?
- Kya ties position se jaate hain, zaroorat se nahi?
- Kya koi aisa loop nahi jo har visit ya har round par ek baar chale?
- Kya output spaces ke saath 1 line hai?

[[code-tabs]]

Saare 5 versions wahi 3 kaam karte hain. Wo round-up formula se har person ki visits nikalte hain. Wo logon ko visits se sort karte hain, aur barabar visits me position se. Wo positions us kram me print karte hain. Python aur C++ pairs sort karte hain; Java aur C packed `long` keys sort karte hain; JavaScript 2-hisse wale comparator se pairs sort karta hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:ration-dry-run]]

Pehla loop zarooraton `7 3 9 4 6` ko visits `3 1 3 2 2` me badalta hai. Sort ke baad pairs `(1, 2), (2, 4), (2, 5), (3, 1), (3, 3)` hain. Doosra loop log padhta hai: `2 4 5 1 3`. Ye wahi kram hai jo humne saari 11 visits haath se chala kar paaya tha, par isme 5 chhote steps aur 1 sort laga.

Corner cases haath se:

- `k = 2` ke saath zarooratein `4 2 6 2`: saare theek multiples, visits `2 1 3 1`, kram `2 4 1 3`.
- `k = 5` ke saath zarooratein `5 6 4`: visits `1 2 1`. Person 1, jiski zaroorat theek `k` hai, round 1 me person 3 se pehle ghar jaata hai. Kram `1 3 2`.
- `k = 2` ke saath zarooratein `3 3 3 3 3`: sabko 2 visits chahiye, to kram queue ka kram `1 2 3 4 5` hai.
- `k = 1`: visits zarooraton ke barabar, aur kram zaroorat se, phir position se.

Phir chhoti zarooraton par, jahan wo tez hai, shabdik queue ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests 1 se 4 tak `k` aur 12 tak zarooratein use karte hain, to theek multiples aam hain. Hamara solution saare 300 par match hua. `a / k + 1` version inme se 107 par alag tha, aur "zaroorat se sort" version 95 par.

> **Note:** Formula milne ke baad bhi shabdik simulation rakho. Wo sabse achcha checker hai: wo saaf sahi hai, aur chhote inputs par tez. Formula par tabhi bharosa hota hai jab wo sainkdon random cases par usse match kare.

**Time complexity:** sort ke liye O(`n log n`). Visits nikalna O(`n`) hai.

**Space complexity:** keys ke liye O(`n`).

Dilchasp baatein:

- **Loop likhne se pehle use gino.** Shabdik queue sahi hai, par 8·10^13 visits program nahi, intezaar hai.
- **Rounds kram rakhte hain.** Peeche jaana kabhi kisi ko aage nikalne nahi deta, to 1 round bilkul queue ke pehle pass jaisa dikhta hai, bas jo log chale gaye unke bina.
- **Integers se round up karo.** `(a + k - 1) / k` sateek hai, floating point se bachata hai, aur theek multiples sambhaalta hai.

Humne kaise test kiya:

- Shabdik queue ne bahut theek multiples wale chhote cases check kiye.
- `k` ke theek multiples wali zarooratein `a / k + 1` pakadti hain.
- Same round me badi zaroorat jo 1 chhoti zaroorat ke aage ho "zaroorat se sort" pakadti hai.
- 10^9 ke paas zarooraton ke saath `k = 1` shabdik queue pakadta hai (TLE).
- 8·10^4 log sort ki speed check karte hain.

Aam galtiyan:

- Zarooratein bahut badi hon tab visit by visit simulate karna.
- `a / k + 1` se round up karna.
- Visits ki ginti ki jagah zaroorat se sort karna.
- Floating point `ceil(a / (double) k)` use karna, jo bade numbers par galat ho sakta hai.
- Ties ko galat disha me todna (badi position pehle).

Is chapter ke related problems: `parking-gate-log` (events se chalne wali queue) aur `pass-the-parcel-circle` (logon ka ek aur ghera, jahan unke nikalne ka kram hi jawab hai).

Interview follow-ups:

- **Agar hume har person ke ghar jaane ka visit number chahiye, sirf kram nahi?** Person `i` `v_i` se pehle ke saare poore rounds ke baad, plus round `v_i` me apni jagah ke baad ghar jaata hai. Har round ke liye gino ki kitne log bache hain; `v_i` se sort karna ye prefix counts ke saath deta hai.
- **Agar `k` har round badle (`k_1, k_2, ...`) to?** Tab person pehle aise round `r` me ghar jaata hai jahan `k_1 + ... + k_r ≥ a_i`. `k` ke prefix sums banao aur har `a_i` ko binary search karo.
- **Agar shop `T` visits ke baad band ho jaaye to?** Har round ke log gin kar dhoondho ki visit `T` kis round me padti hai, aur sirf wo log print karo jo usse pehle khatam hue.
- **Agar kuch log buzurg hon aur har round me hamesha pehle serve hon to?** Tab round ke andar kram hai "buzurg pehle, phir position se": bas ise sort key me jodo.

**Revision card:** person `i` round `ceil(a_i / k) = (a_i + k - 1) / k` me khatam hota hai. Peeche jaana aapsi kram rakhta hai, to round ke andar pehli queue ka kram chalta hai. (round, position) se sort karo. Jaal: shabdik queue (TLE), `a / k + 1` (theek multiples), zaroorat se sort.

**Jab simulation ek hi pattern baar baar dohraaye, to saabit karo ki 1 round kya karta hai, aur formula se seedha ant par koodo.**
