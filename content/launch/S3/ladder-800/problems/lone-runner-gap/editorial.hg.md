## Samasya

**`t` heats me se har ek me, heat ke sabse chhote time wale har runner ko hatao. Bache hue runners me sabse bada time minus sabse chhota time print karo, ya -1 agar koi nahi bacha.**

```
Input:
3
5
52 48 61 48 55
4
70 66 70 74
3
90 80 85

Output:
9
4
5
```

Heat 1 me best time 48 hai, aur 2 runners ka yahi hai, to dono jaate hain. Times 52, 61 aur 55 rukte hain, aur `61 - 52 = 9`. Heat 2 me 66 wala runner jaata hai, aur 70, 70 aur 74 rukte hain: `74 - 70 = 4`. Heat 3 me 80 wala runner jaata hai, aur `90 - 85 = 5`.

## Samasya samjho

Apne shabdon me: har heat me gold medal un sabko milta hai jinka best time same hai, aur wo sab track chhod dete hain. Hum un runners ko dekhte hain jo abhi bhi wahan hain. Unme hume sabse slow time minus sabse tez time chahiye. Agar wahan koi nahi bacha, hum -1 print karte hain.

Jo phrases maayne rakhte hain:

- **"Sabse kam time wala har runner"** aur **"agar 2 runners ka best time same hai, dono chale jaate hain"**. Hum ek value hatate hain, position nahi. Agar best time 3 baar aata hai, saare 3 runners jaate hain.
- **"Agar theek 1 runner ruka, chasing gap 0 hai."** 1 time minus khud 0 hai. Ye bilkul special case nahi, par statement ise saaf likhta hai taaki hum koi special case na bana lein.
- **"Agar koi nahi ruka, gap hota hi nahi"** aur **"ya -1 agar aisa koi runner nahi"**. Ye 2 tareekon se hota hai: 1 runner wali heat, aur aisi heat jahan har runner ka time same hai. Doosra tareeka bhoolna aasaan hai.
- **"`1 ≤ a_i ≤ 10^9`"**. Gap zyaada se zyaada `10^9 - 1` hai, jo 32-bit `int` me fit hota hai. Yahan overflow nahi; khatra kahin aur hai.
- **"`n` ka sum zyaada se zyaada `2 · 10^5`"**. Hum har heat par kuch baar chal sakte hain, par runners ke har pair ko compare nahi kar sakte.

Dhyaan do ki statement kya **nahi** poochta. Wo winner aur doosre runner ke beech ka gap nahi poochta, aur poori heat ka gap bhi nahi. Dono lalchane wali galat readings hain, aur har ek sample 1 par alag number deti hai: poori heat `61 - 48 = 13` deti hai, winner-se-doosre ka gap `52 - 48 = 4` deta hai. Jawab 9 hai.

### Statement me clue

Koi topic tag nahi, par 2 shabd batate hain ki kya nikaalna hai: **"sabse bada"** aur **"sabse chhota"**. Kisi group ki sabse badi aur sabse chhoti value ka sawaal, jahan runners ka order maayne nahi rakhta, min/max scan hai. Hume sort nahi karna, aur kuch numbers ke alawa kuch store nahi karna.

Doosra clue ek sentence hai jo "kuch nahi" ke baare me hai: **"Agar koi nahi ruka"**. Jab statement batata hai ki khaali group ke liye kya print karna hai, to wo keh raha hai ki khaali groups tests me aate hain. Aur jab khaali group kisi filter se aata hai, jaise "best time wale har runner ko hatao", to filter sabko hata sakta hai. Wahi sentence is problem ke trap ki chetavni hai.

> **Note:** Jab statement batata hai ki set khaali hone par kya print karna hai, to set ke khaali hone ka har tareeka dhoondho: sirf `n = 1` nahi, balki "saari values equal" aur koi bhi filter jo sab kuch hata sake.

## Hal tak pahuncho

Hum chhoti heats haath se karte hain. Har ek 1 rule dikhane ke liye chuni gayi hai.

**Example 1:** `52 48 61 48 55`.

**Kyun ye example?** Best time do baar aata hai. Agar hum 48 wala sirf 1 runner hatayein, to doosra 48 rukta hai, aur gap `61 - 48 = 13` ban jaata hai. Statement kehta hai dono jaate hain, to rukne wale 52, 61 aur 55 hain, aur jawab 9 hai. Ye example rule pakka karta hai: **value hatao, uski har copy**.

**Example 2:** `40 45`.

**Kyun ye example?** Ye jawab wali sabse chhoti heat hai. 40 jaata hai, 45 akela rukta hai, aur 1 runner ka gap `45 - 45 = 0` hai. Sahi min/max scan yahan bina extra code ke 0 deta hai: sabse chhota aur sabse bada rukne wala ek hi runner hai.

**Example 3:** `7`, 1 runner wali heat.

**Kyun ye example?** Ye title wala akela runner hai. Runner ka time best hai, kyunki aur koi hai hi nahi. Runner jaata hai, aur koi nahi rukta. Jawab -1 hai.

**Example 4:** `50 50 50 50`.

**Kyun ye example?** Isme 4 runners hain, to "agar `n == 1` to -1 print karo" jaisa check nahi chalta. Par har runner ka best time same hai, to har runner jaata hai, aur phir koi nahi rukta. Jawab -1 hai. Ye wo case hai jo "akela runner" wali soch chhod deti hai: `n = 4` ke saath khaali group.

**Example 5:** `9 9 9 9 10`.

**Kyun ye example?** Ye ulta kona hai: 4 runners jaate hain aur theek 1 rukta hai. Jawab 0 hai, -1 nahi. Jo program kehta hai "zyaadatar times equal hon to -1" ya "2 se kam rukein to -1", wo yahan fail hota hai.

**Example 6:** `12 7 7 20 7 15`, kadam-dar-kadam.

**Kyun ye example?** Best time 7 beech me hai, 3 baar, rukne walon ke beech. Hum dekhna chahte hain ki jaane wale runners ke upar se koodte hue scan `lo`, `hi` aur `left` ko sahi rakhta hai. Pass 1 `best = 7` dhoondhta hai. Pass 2 `left = 0` se shuru hota hai.

- `12`: 7 nahi, aur `left` 0 hai, to `lo = 12`, `hi = 12`, `left = 1`.
- `7`: `best` ke barabar, skip.
- `7`: skip.
- `20`: `hi` se bada, to `hi = 20`, `left = 2`.
- `7`: skip.
- `15`: na 12 se chhota na 20 se bada, to sirf `left = 3`.

Jawab `20 - 12 = 8` hai. 7 wale 3 runners ne `lo` ya `hi` ko kabhi nahi chhua, line me wo kahin bhi khade hon.

To plan ye hai:

```
best = smallest time of the heat
stayers = every time that is not equal to best
if stayers is empty: print -1
else: print max(stayers) - min(stayers)
```

### Brute force

Sabse seedha sahi tareeka sort karna hai. Sort ke baad best time ki saari copies aage, saath-saath khadi hoti hain. Hum wo poora pehla group chhodte hain, aur jo bachta hai wo rukne wale hain, ab bhi sorted. Unka sabse bada time aakhri hai, aur sabse chhota time chhode gaye group ke baad wala pehla.

```
sort a
k = 0
while k < n and a[k] == a[0]: k = k + 1
if k == n: print -1
else: print a[n - 1] - a[k]
```

`k` wala loop zaroori line hai: wo barabar best times ka poora group chhodta hai, sirf `a[0]` nahi. Sort ki keemat `O(n log n)` hai. In limits ke liye ye kaafi tez hai, to yahan "brute force" bilkul slow nahi. Ye bas ek doosra tareeka hai jis par bharosa karna aasaan hai, aur hum ise main solution check karne ke liye use karte hain.

### Optimal

Hume rukne walon ka poora order nahi chahiye. Hume unke baare me sirf 3 baatein chahiye: kitne hain, sabse chhota aur sabse bada. To 2 passes kaafi hain.

1. Pass 1: `best` dhoondho, sabse chhota time.
2. Pass 2: `x != best` wale har time `x` ke liye `left` me 1 jodo, aur `lo` aur `hi` update karo.
3. Agar `left == 0`, -1 print karo. Warna `hi - lo` print karo.

Ye sahi kyun hai? Pass 2 theek rukne walon ko visit karta hai, kyunki runner theek tab rukta hai jab uska time `best` nahi. Rukne walon par `lo` aur `hi` dekhi gayi sabse chhoti aur sabse badi value hain, to wo rukne walon ka minimum aur maximum hain. Aur `left == 0` theek tab hota hai jab har time `best` ke barabar ho, jo `n = 1` aur all-equal heat dono ko 1 test me cover karta hai.

**`lo` aur `hi` kaise shuru karein?** 2 aam tareeke hain.

- Unhe **sentinels** se shuru karo: `lo = 2 · 10^9`, kisi bhi time se bada, aur `hi = 0`, kisi bhi time se chhota. Tab pehla rukne wala hamesha `lo` se chhota aur `hi` se bada hota hai, aur dono badal jaate hain.
- Unhe **pehle rukne wale** se shuru karo: jaise hamare code me, update tab karo jab `left == 0` ho ya nayi value behtar ho. Tab koi rukne wala hone ke baad `lo` aur `hi` me kabhi banawati value nahi rehti.

Dono chalte hain, jab tak print se pehle hum `left` check karein. Mushkil tab shuru hoti hai jab hum check bhool jaate hain.

**Lalchane wala galat mod.** C++ me tum sentinel version likhte ho aur seedha `hi - lo` print karte ho, kyunki "koi na koi hamesha bachta hai". Dono samples chalate ho. Samples ki har heat me kam se kam 1 rukne wala hai, to dono pass. **Lekin ye galat jawab deta hai!** Heat `7` par koi nahi rukta, to `lo` ab bhi `2000000000` hai aur `hi` ab bhi 0, aur program `0 - 2000000000 = -2000000000` print karta hai. `50 50 50 50` par bhi yahi number print hota hai. Dono ka sahi jawab -1 hai.

Thodi behtar koshish `if (n == 1) print -1` jodti hai. Ye Example 3 theek karti hai aur Example 4 par phir bhi fail hoti hai: 4 equal times `n == 1` se nahi pakde jaate, sentinels phir bahar aa jaate hain, aur Java me `lo = Integer.MAX_VALUE` ke saath program `-2147483647` print karta hai. Poochne wala sawaal "kya `n` chhota hai?" nahi, balki "**kya koi bacha hai?**" hai. Rukne walon ko ginna iska seedha jawab deta hai, group ke khaali hone ke har tareeke ke liye.

> **Note:** Sentinel ek vaada hai ki wo badla jaayega. Sentinel se bani koi cheez print karne se pehle check karo ki vaada poora hua: jo values use ki unhe gino.

Teesra galat mod "har" shabd ke baare me hai. Sort karo aur sirf `a[0]` hatao: `52 48 61 48 55` par doosra 48 rukta hai, aur program 13 print karta hai. Ye sample 1 par turant fail hota hai, jo kismat ki baat hai. 2 sentinel bugs zyaada bure hain, kyunki wo har sample pass karte hain.

## Code likho

Typing se pehle statement se ek checklist:

- Kya hum best time wale **har** runner ko hatate hain?
- Kya hum ginte hain ki kitne runners ruke?
- Kya wo ginti 0 hone par hum -1 print karte hain, `n = 1` aur all-equal heats dono ke liye?
- Kya theek 1 runner rukne par hum 0 print karte hain, bina special case ke?
- Kya output har heat ki 1 line hai?

C++ `ios::sync_with_stdio(false)` ke baad `cin` se padhta hai aur `best` `min_element` se dhoondhta hai. Java ek chhote byte reader se padhta hai, kyunki `2 · 10^5` numbers ho sakte hain, aur `best` `Arrays.stream(a).min()` se dhoondhta hai. Saare versions output 1 string me banate hain aur ek baar print karte hain.

[[code-tabs]]

**C++ aur Java details.** Times `int` me fit hote hain, aur har gap bhi. Par dekho kya hota hai jab sentinels `int` ke kinaaron par hon. Agar tum `lo = INT_MAX` aur `hi = INT_MIN` se shuru karo aur khaali group ke liye `hi - lo` print karo, to C++ me subtraction khud overflow hota hai, jo undefined behaviour hai, aur Java me wo ghoomkar 1 jaisa chhota positive number ban jaata hai. To bug saaf galat negative number bhi print nahi karta; wo kuch aisa print kar sakta hai jo asli jawab jaisa dikhe. Ye 1 aur wajah hai ki pehle `left` check karo aur kabhi aise sentinel se hisaab mat karo jo badla na gaya ho.

Har version me `lo` aur `hi` 0 se shuru hote hain, par `left > 0` check hone ke baad hi padhe jaate hain, aur pehla rukne wala hamesha dono ko overwrite karta hai. To start value kabhi output tak nahi pahunch sakti, wo kuch bhi ho.

## Jaancho aur seekho

Chalo code ko sample 1 par chalta dekhte hain.

[[visual:lone-runner-dry-run]]

Heat 1 me best time 48 hai, aur 3 rukne wale 52, 61 aur 55 `lo` aur `hi` ko 52 aur 61 tak le jaate hain: jawab 9 hai. Heat 2 me best time 66 hai, rukne wale 70, 70 aur 74 hain, aur jawab 4 hai. Heat 3 me rukne wale 90 aur 85 hain, aur jawab 5 hai.

Dono samples ki har heat me kam se kam 1 rukne wala hai, to wo trap nahi pakad sakte. Hum apni heats jodte hain:

- `7`: akela runner. Expected -1. Sentinel program `-2000000000` print karta hai.
- `5 5`: 2 runners, dono ka best time. Expected -1. `n == 1` ka check ise nahi dekhta.
- `50 50 50 50`: wahi, 4 runners ke saath.
- `9 9 9 9 10`: 1 rukne wala. Expected 0.
- `8 3 8 8`: 3 rukne wale, saare equal. Expected 0.
- `1 1000000000 2`: kinaare wale times. Expected `999999998`.
- 1 runner wali `10^4` heats: har line -1 honi chahiye.

Phir stress test: bahut saari chhoti heats par brute force vs hamara solution, times 1 se 6 tak. Sirf 6 alag times ke saath equal times har jagah hain, aur jahan sab chale jaate hain aisi heats lagbhag har file me aati hain.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. Sentinel program ko `./sol` banane par loop pehle hi seed par ruk gaya, heat `4 4` par: 2 runners, dono ka best time.

**Time complexity:** har heat O(n), kul O(`n` ka sum). Zyaadatar keemat input padhne ki hai.

**Space complexity:** 1 heat ke times ke liye O(n). Input ko 2 baar padhkar ye O(1) bhi ho sakta tha, par 1 heat store karna aasaan aur sasta hai.

Dilchasp baatein:

- **"Best hatao" ek value hatata hai, position nahi.** Wo 1 shabd, "har", sample 1 me 9 aur 13 ka farak hai.
- **Khaali group ka imaandaar check ginna hai.** "`n == 1`", "sort ke baad pehla aur aakhri equal" aur "`hi < lo`" sab khaalipan ko kisi aur cheez se andaaza lagane ki koshish karte hain. `left == 0` seedha sawaal poochta hai.
- **1 rukne wale ko special case nahi chahiye.** Agar scan sahi hai, to `hi - lo` khud 0 hai.
- **Jawab -1 output ka hissa hai, error nahi.** Bahut beginners "koi nahi bacha" ko aisi sthiti maante hain jo asal me ho hi nahi sakti. Contest tests me ye aksar sabse aam hidden case hota hai, kyunki ise banana sasta hai aur ye bahut programs pakadta hai.

Aam galtiyan:

- Best time wala sirf 1 runner hatana.
- Koi na ruke tab bhi `hi - lo` print karna, jisse sentinels output tak pahunchte hain.
- `n == 1` check karna aur saare equal times wali heats bhool jaana.
- Poori heat ka gap, ya winner aur doosre runner ka gap jawab me dena.

Ye problem jo trap sikhata hai: **`n = 1` / all-equal / khaali edge case.** "Best time wale har runner ko hatao" jaisa filter khaali group chhod sakta hai, `n = 1` par bhi aur jab har value same ho tab bhi. Jo code maanta hai ki "koi na koi hamesha bachta hai" wo -2000000000 jaise sentinels se bane numbers print karta hai, aur un samples ko pass karta hai jinki har heat me sanyog se koi rukne wala hai. Har submit se pehle poocho: jis group par main hisaab kar raha hoon kya wo khaali ho sakta hai? `n = 1` aur "saari values equal" haath se try karo, aur code se use ki gayi values ginwao.

> **Note:** Har min/max problem ke liye submit se pehle 3 chhote inputs test karo: 1 value, 2 equal values, aur 2 alag values. Inme 1 minute lagta hai aur ye zyaadatar edge-case bugs pakad lete hain.

Related problems: is chapter me `matching-sock-pairs` (list par ek pass wali ek aur ginti, jahan trap is baar `int` range se bada total hai) aur Codeforces 800 families wale chapter me `min-max-gap-fix` (ek min/max gap jahan chhota `n` bhi trap hai).

Interview follow-ups:

- **Agar 3 sabse achhe alag times sab medals paayein (gold, silver, bronze) aur chale jaayein?** 3 sabse chhoti alag values dhoondho, unme se kisi bhi value wale har runner ko hatao, aur wahi scan chalao. Ab group tab khaali hai jab zyaada se zyaada 3 alag times hon.
- **Agar har runner ke finish hone ke baad, order me, chasing gap print karna ho?** Runners aate hue best time aur baakiyon ke `lo`, `hi` aur `left` rakho. Best ke barabar time kuch nahi badalta. Bada time rukne walon me judta hai. Naya, chhota best time purane best runners ko track par wapas bhejta hai: purana best naya `lo` banta hai, kyunki wo har rukne wale se chhota hai, aur `hi` tabhi badalta hai jab pehle rukne wale khaali the.
- **Agar times equal ho sakte hain aur coach un rukne walon ki ginti chahta hai jinka time sabse chhota rukne wala time hai?** `lo` ke saath ek count rakho: jab `lo` chhota ho use 1 par reset karo, jab `x == lo` ho 1 jodo.
- **Agar sabse slow runners ko bhi jaana ho, taaki heat ka sirf beech wala hissa ruke?** Sabse chhote aur sabse bade time ki har copy hatao. Ab group tab khaali hai jab heat me zyaada se zyaada 2 alag times hon, to `5 9 5 9` bhi -1 deta hai. Wahi counter `left` in saare cases ko pakadta hai.

**Gap print karne se pehle poocho "kya koi bacha hai?": rakhi gayi values gino, aur `n = 1` aur all-equal case ko usi 1 check se -1 jawab dene do.**
