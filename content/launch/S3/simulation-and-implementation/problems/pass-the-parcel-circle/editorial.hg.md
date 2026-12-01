## Samasya

**`n` bachche ek circle me baithe hain aur ek parcel paas karte hain. Round `j` me parcel `s_j` jagah chalta hai (`s_j` positive ho to clockwise, negative ho to ulti taraf), jiske haath me parcel hai wo bachcha chala jaata hai, aur parcel agle clockwise bachche ko milta hai. Bachche kis order me jaate hain wo print karo, aur aakhri bacha hua bachcha.**

```
Input:
5
2 -1 7 0

Output:
3 2 5 1
4
```

Parcel bachche 1 se shuru hota hai. Wo 2 jagah chal kar bachche 3 tak jaata hai, jo chala jaata hai. Bachche 4 ko milta hai, wo 1 jagah peeche bachche 2 tak jaata hai, jo chala jaata hai. Bachche 4 ko phir milta hai, aur aise hi. Bachcha 4 aakhri baitha hua hai.

## Samasya samjho

Ye ek classic party game hai, aur statement use exact rules me badalta hai. Rules chhote hain, par unme se 3 me jaal chhupa hai: bachche ke jaate hi kya hota hai, negative step ka matlab kya hai, aur bahut bade step ka matlab kya hai. Isliye hum checklist se shuru karte hain.

Apne shabdon me: Kochi ki ek birthday party me `n` bachche ek circle me baithe hain, clockwise 1 se `n` tak numbered, to bachcha `n` bachche 1 ke bagal me baitha hai. Parcel bachche 1 se shuru hota hai. `n - 1` rounds hain. Round `j` me music tab tak bajta hai jab tak parcel `s_j` jagah chalta hai. Jab music rukta hai, jiske haath me parcel hai wo bachcha circle chhod deta hai aur parcel agle clockwise bachche ko de deta hai jo abhi baitha hai.

**Statement se checklist.**

1. Baithe hue bachche ek circle banate hain, clockwise order 1, 2, ..., `n` me, aur aakhri ke baad phir pehla aata hai.
2. Shuru me bachche 1 ke paas parcel hai.
3. Round `j` me parcel `|s_j|` jagah chalta hai: `s_j > 0` ho to clockwise, `s_j < 0` ho to counter-clockwise. Agar `s_j = 0` to wo nahi chalta.
4. Jiske paas parcel hai wo chala jaata hai.
5. Parcel jaane wale bachche se agle clockwise bachche ko jaata hai.
6. `n - 1` rounds ke baad 1 bachcha bachta hai.
7. Jaane ka order 1 line par print karo, phir agli line par aakhri bachcha.

Rule 5 wo hai jise log sabse zyaada galat karte hain. Parcel "1 jagah aur" nahi chalta. Wo us bachche ko jaata hai jo jaane wale ke theek baad baitha tha. Wo bachcha skip nahi hota aur use dobara ginna nahi padta.

Ab limits.

- `n` 2 se 5000 tak hai. To zyaada se zyaada 4999 rounds hain.
- Har `s_j` -2147483647 se 2147483647 tak hai: wo 32-bit `int` me aata hai, par bas mushkil se.
- Ek step circle se bahut bada ho sakta hai. 5 bachchon ke circle me 2147483647 jagah chalna circle ke karodon chakkar lagaana hai.
- `n ≤ 5000` ke saath, list se 1 bachcha baaki ko khiska kar hatana theek hai: kul lagbhag `n · n / 2 = 1.25·10^7` shifts. Hume koi khaas data structure nahi chahiye.

> **Note:** `n` ki limit jawab ka hissa hai. `n ≤ 5000` kehti hai "simple list allowed hai". `s` ki limit kehti hai "har baar 1 jagah mat chalo".

Solution ka shape:

```
kids = [1 .. n], holder at position 0 -> each round: move, remove, hand on -> print the order and the last child
```

## Hal tak pahuncho

Chalo sample ko haath se khelte hain. Hum baithe hue bachchon ko clockwise order me ek list me rakhte hain, aur ek number `idx`: us list me parcel wale bachche ki position.

**Example 1:** `n = 5`, steps `2 -1 7 0` → `3 2 5 1`, phir `4`.

**Kyun ye example?** Isme ek positive step, ek negative step, circle se bada ek step, aur 0 ka ek step hai. Rule 3 ka har hissa ek baar use hota hai.

```
kids [1 2 3 4 5], idx 0 (child 1)
s = 2:  idx 0 + 2 = 2 -> child 3 leaves -> kids [1 2 4 5], idx 2 (child 4)
s = -1: idx 2 - 1 = 1 -> child 2 leaves -> kids [1 4 5],   idx 1 (child 4)
s = 7:  7 mod 3 = 1, idx 1 + 1 = 2 -> child 5 leaves -> kids [1 4], idx 2 = end, wrap to 0 (child 1)
s = 0:  idx 0 -> child 1 leaves -> kids [4]
```

Har removal ke baad wali line dekho. Jab position 2 wala bachcha 3 jaata hai, bachcha 4 position 2 me khisak aata hai. To "agla clockwise bachcha" **usi** position `idx` par hai. Hum 1 nahi jodte. Sirf ek special case hai jab jaane wala list me aakhri tha: tab koi khisak kar nahi aata, aur agla clockwise bachcha list me pehla hai, position 0.

**Example 2:** `n = 6`, steps `-1 -8 0 4 -3` → `6 3 4 1 5`, phir `2`.

**Kyun ye example?** Ye position 0 se ek negative step se shuru hota hai, jo "shuruaat ke paar" circle ke end tak jaata hai. Isme circle se bada ek negative step bhi hai.

```
kids [1 2 3 4 5 6], idx 0
s = -1: -1 mod 6 = 5, idx 5 -> child 6 leaves -> kids [1 2 3 4 5], idx 5 = end, wrap to 0
s = -8: -8 mod 5 = 2, idx 2 -> child 3 leaves -> kids [1 2 4 5], idx 2 (child 4)
s = 0:  idx 2 -> child 4 leaves -> kids [1 2 5], idx 2 (child 5)
s = 4:  4 mod 3 = 1, idx (2 + 1) mod 3 = 0 -> child 1 leaves -> kids [2 5], idx 0
s = -3: -3 mod 2 = 1, idx 1 -> child 5 leaves -> kids [2]
```

5 bachchon me 8 jagah counter-clockwise chalna 2 jagah clockwise chalne jaisa hai: 8 peeche matlab 1 poora circle peeche (5) aur 3 aur peeche, aur 3 peeche matlab 2 aage. `-8 mod 5 = 2` yahi kehta hai, bas shart ye hai ki `mod` 0 se 4 ke beech jawab de.

**Example 3:** `n = 4`, steps `1 2147483647 0` → `2 4 1`, phir `3`.

**Kyun ye example?** Doosra step sabse bada allowed hai. Pehle round ke baad `kids = [1 3 4]` aur `idx = 1`. Asli move `2147483647 mod 3 = 1` hai, to `idx = 2` aur bachcha 4 jaata hai. Ye example 2 alag galat programs todta hai, jaisa hum dekhenge.

**State.**

- `kids`: baithe hue bachche, clockwise order me.
- `idx`: `kids` me parcel wale bachche ki position.
- `left`: ab tak ka jaane ka order, output ke liye.

### Brute force

Bilkul wahi karo jo party me hota hai. `n` seats apni jagah rakho, aur jaane wale bachche ko "nahi baitha" mark karo. Parcel chalane ke liye har baar 1 seat chalo, `|s|` baar, khaali seats skip karte hue, sign ke hisaab se clockwise ya counter-clockwise.

```
for each round:
    repeat |s| times: holder = next (or previous) sitting child
    holder leaves
    holder = next sitting child clockwise
```

Ye saaf taur par sahi hai, aur ise kabhi `mod` ya list ke wrap ke baare me sochna nahi padta: seats ek asli circle hain. Isse ye chhote steps ke liye perfect checker banta hai. Par ek step 2147483647 ho sakta hai, aur itni seats chalna 1 round ke liye seconds leta hai. "Har baar 1 jagah" ke hamare C++ version ne akele Example 3 par lagbhag 2.4 seconds liye.

### Optimal

2 observations har round ko fast banate hain.

1. **Sirf remainder maayne rakhta hai.** Circle me `m` bachche hon to `m` jagah chalna parcel ko usi bachche par waapas laata hai. To `s` jagah chalna `s mod m` jagah chalne jaisa hai, jahan `mod` 0 se `m - 1` tak value deta hai. Ye negative `s` ke liye bhi kaam karta hai: `-1 mod 6 = 5` matlab "1 jagah peeche 5 jagah aage hai".
2. **Agla holder pehle se `idx` par hai.** List se position `idx` hataane ke baad uske baad wale sab 1 jagah left khisakte hain, to agla clockwise bachcha ab `idx` par hai. Agar `idx` ab list ki length ke barabar hai, to 0 par wrap karo.

```
kids = [1, 2, ..., n]; idx = 0
for each step s:
    m = len(kids)
    idx = (idx + reduce(s, m)) mod m
    left.append(kids[idx]); remove kids[idx]
    if idx == len(kids): idx = 0
print left, then kids[0]
```

Helper `reduce(s, m)` 0 se `m - 1` tak `s mod m` lautata hai. Ab har round 1 remainder aur 1 removal hai. Removal zyaada se zyaada `n` numbers khiskaata hai, to poora game O(n^2) hai, `n = 5000` ke liye lagbhag 1.25·10^7 simple moves.

Remainder wala rule sahi kyun hai? Circle ki positions ko clockwise 0 se `m - 1` number do. Position `p` se 1 jagah clockwise `(p + 1) mod m` hai, aur 1 jagah counter-clockwise `(p - 1) mod m`. Ye `|s|` baar karna `p` me `s` jodta hai, mod `m`. Aur pehle jod kar end me remainder lena har step par remainder lene jaisa hi result deta hai.

**Galat mod 1: removal ke baad 1 jodna.** "Parcel agle bachche ko jaata hai", to removal ke baad `idx = idx + 1` likhna lalchata hai. **Lekin ye galat jawab deta hai!** List pehle hi khisak chuki hai, to `idx + 1` asli agle bachche ko skip karta hai. Example 1 me bachche 3 ke jaane ke baad parcel position 2 par bachche 4 ke paas hona chahiye; `+ 1` ke saath wo bachche 5 ke paas jaata hai. Program `3 2 5 1` aur `4` ki jagah `3 4 2 1` aur phir `5` print karta hai. Fix ye hai ki removal ke baad wali list ke baare me socho, usse pehle wale circle ke baare me nahi.

**Galat mod 2: raw step ko position me jodna, `int` me.** Java ya C++ me koi `int idx` aur `int s` ke saath `idx = ((idx + s) % m + m) % m` likhta hai. Ye negative steps bhi sambhaal leta hai. Par `idx + s` 2147483647 paar kar sakta hai. Example 3 me ye `1 + 2147483647` hai, jo Java me -2147483648 par wrap hota hai. Phir `% 3` -2 deta hai, fix 1 deta hai, aur galat bachcha jaata hai: program `2 3 4` aur phir `1` print karta hai. `s` ko pehle reduce karo, jab wo akela hai: `s % m` chhota hai, aur `idx + (s % m)` `2m` se neeche hai, to overflow nahi ho sakta. Ya `long` use karo.

**Galat mod 3: har baar 1 jagah chalna.** Ye brute force hai: sahi, aur jab step 2147483647 ke paas ho to har round seconds. Hamare bade tests me aise hazaaron steps hain.

**Galat mod 4: bhoolna ki `%` negative ho sakta hai.** C++, Java aur JavaScript me `-8 % 5` -3 hai, 2 nahi. Agar tum sign theek kiye bina `(idx + s) % m` ko index ki tarah use karo, to tum position -3 padhte ho: Java me ye exception phenkta hai, aur C++ me vector ke bahar ki memory padhta hai. Python ka `%` pehle se 2 lautata hai. Helper `reduce` remainder negative ho to `m` jodta hai.

**Galat mod 5: current size `m` ki jagah pehle size `n` se reduce karna.** Circle har round 1 se chhota hota hai. `s mod n` sirf round 1 me sahi hai. Ye doosri shakal me "state update nahi hui" wala bug hai: `m` har round me dobara padhna padta hai.

**Helper par bharosa karne se pehle use haath se check karo.** Helper chhota hai, to use akele un values par test karo jinke jawab tumhe pata hain:

```
reduce(7, 3)           = 1   (7 = 2 * 3 + 1)
reduce(-1, 6)          = 5   (1 back is 5 forward)
reduce(-8, 5)          = 2   (-8 % 5 is -3 in C++, then -3 + 5 = 2)
reduce(10, 5)          = 0   (2 full circles)
reduce(2147483647, 3)  = 1
reduce(-2147483647, 2) = 1
```

Agar saari 6 lines sahi aayein, to sign, size aur badi values sambhal li gayi hain. Phir main loop ko bas ise call karna hai. Ye aadat, har helper ko 5 ya 6 jaani hui values par test karna, bahut time bachaati hai: jab baad me poora program fail ho, tumhe pehle se pata hai ki wajah helper nahi hai.

> **Note:** Circle ke liye 1 helper likho jo kisi bhi step ko 0 se `m - 1` tak ke move me badle. Phir sign aur size ke saare sawaal 1 jagah rehte hain, aur main loop simple rehta hai.

**C++.** `vector<int> kids`, `kids.erase(kids.begin() + idx)`, aur ek lambda `auto reduce = [](long long s, int m) { long long r = s % m; return (int)(r < 0 ? r + m : r); };`. Safe rehne ke liye `s` ko `long long` me padho.

**Java.** `ArrayList<Integer> kids` aur `int` index ke saath `kids.remove(idx)` (`Integer` argument ke saath ye value se hataata!). Ek static helper `static int reduce(long s, int m)`. `BufferedReader` aur `StringTokenizer` se padho.

**Python aur JavaScript.** Python ka `s % m` kabhi negative nahi hota, aur `list.pop(idx)` position se hataata hai. JavaScript me `%` C++ ki tarah sign rakhta hai, aur `splice(idx, 1)` 1 element hataata hai; har step 2^53 se neeche hai, to numbers exact hain.

## Code likho

Type karne se pehle checklist ek baar aur dekho:

- Kya parcel position 0, bachche 1, se shuru hota hai?
- Kya har step **current** size `m` se reduce hota hai, 0 se `m - 1` tak result ke saath?
- Removal ke baad kya `idx` wahi rehta hai, aur sirf tab 0 par wrap hota hai jab wo nayi length ke barabar ho?
- Kya step `idx` me jodne se **pehle** reduce hota hai, taaki kuch overflow na ho?
- Kya pehli output line par theek `n - 1` numbers hain?

[[code-tabs]]

Saare 3 versions ek hi loop follow karte hain: reduce, move, remove, wrap. C++ version `kids` ko `vector<int>` me rakhta hai aur `reduce` lambda use karta hai. Java version `ArrayList<Integer>` use karta hai aur `int` index se hataata hai. Python version `pop(idx)` aur built-in `%` use karta hai.

## Jaancho aur seekho

Chalo code ko pehla sample khelte dekhte hain.

[[visual:parcel-dry-run]]

Parcel position 0 se position 2 jaata hai aur bachcha 3 chala jaata hai; bachcha 4 position 2 me khisak aata hai. -1 ka step parcel ko position 1 par laata hai, aur bachcha 2 jaata hai. 3 bachchon me 7 ka step 1 jagah hai, to parcel position 2 par jaata hai aur bachcha 5 jaata hai; wo list ka end tha, to parcel bachche 1 par wrap hota hai. 0 ka step bachche 1 ko bhejta hai, aur bachcha 4 aakhri hai.

**Corner cases**, har ek ke saath code kya karta hai:

- `n = 2`: 1 round, aur output ki har line par 1 bachcha.
- `s = 0`: holder turant chala jaata hai.
- `s` `m` ka multiple: parcel chakkar laga kar usi bachche par lautta hai, jo chala jaata hai.
- Jaane wala list ka aakhri bachcha hai: parcel pehle par wrap hota hai.
- Position 0 se negative step: wo list ke end par jaata hai.
- Lagaataar kai 0 ke steps: bachche holder se shuru karke clockwise order me ek ke baad ek jaate hain.
- `s = 2147483647` ya `s = -2147483647`: remainder ise 1 step me sambhaal leta hai, aur pehle reduce karna overflow se bachata hai.

Phir stress test, seat-by-seat brute force ke against, chhote steps ke saath:

```
for i in $(seq 1 300); do
  echo "$i 9 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

9 bachchon aur -10 se 10 tak ke steps ke saath, circle se bade steps aur removal ke baad wrap dono baar-baar hote hain. Hamara reference saare 300 par match hua. `idx + 1` wala version pehle hi seed par fail hua. Overflow wala version har chhote test me pass hua, jaisa expected tha: wo sirf tab toot-ta hai jab `idx + s` 2147483647 paar kare, isliye hamare bade tests us value ke paas ke steps use karte hain.

> **Note:** Chhote numbers wala stress test overflow nahi dhoondh sakta. Har bug ke liye poochho ki kaunse tests use dikha sakte hain. Chhote random tests logic bugs dhoondhte hain; type limit ke paas ki badi values overflow dhoondhti hain.

**Time complexity:** removals ke liye O(n^2), `n = 5000` par zyaada se zyaada lagbhag 1.25·10^7 shifts; har step khud O(1) hai.

**Space complexity:** list aur output ke liye O(n).

Dilchasp baatein:

- **Circle ek list plus remainder hai.** Positions 0 se `m - 1` aur `mod m` tumhe circle muft me dete hain.
- **Removal ke baad list tumhare liye khiskaati hai.** Agla bachcha usi position me khisak aata hai.
- **Jodne se pehle reduce karo.** Remainder chhota hai, to uske baad ka sum bhi chhota hai.
- **Output thoda khud ko check karta hai.** Pehli line me `n - 1` alag numbers hone chahiye, doosri line me wo 1 number jo usme se gayab hai. Agar tumhara program kabhi ek bachcha do baar print kare, to removal ya wrap galat hai, aur chhote test par tum ise ek nazar me pakad sakte ho.

Humne kaise test kiya:

- Brute force ne saare chhote tests check kiye.
- Jahan list ka aakhri bachcha jaata hai, wo tests missing wrap pakadte hain.
- Negative steps wale tests `%` ka galat sign pakadte hain.
- 2147483647 ke paas steps wale tests `idx + s` overflow pakadte hain.
- Bahut saare huge steps wale tests har baar 1 jagah wale program ko rokte hain.

Aam galtiyan:

- Removal ke baad `idx + 1`.
- C++, Java ya JavaScript me negative number par `%` use karna bina sign theek kiye.
- Reduce karne se pehle `s` ko 32-bit `int` me `idx` me jodna.
- Current size ki jagah `n` se reduce karna.
- Java me `kids.remove(idx)` (position se) ki jagah `kids.remove(Integer.valueOf(idx))` (value se).

Is chapter ke related problems: `ration-queue-rounds` (ek line jo har round badalti hai) aur `conveyor-merge-sim` (ek aur process jahan items ke poore hone ka kram hi output hai).

Interview follow-ups:

- **Agar har round ek hi step `s` use kare to?** Rules wahi hain, to code wahi hai. Bas input chhota hai.
- **Agar rounds ke beech naye bachche circle me jud sakein to?** Naye bachche ko `kids` me sahi position par insert karo, aur agar wo position `idx` par ya usse pehle hai, to `idx` me 1 jodo taaki parcel usi bachche ke paas rahe. Baaki loop wahi rehta hai.
- **Agar `n` 10^6 ho to?** Tab list se hataana bahut slow hai, aur tumhe aisa structure chahiye jo "`k`-th baitha hua bachcha" jaldi dhoondhe, jaise Fenwick tree. Wo alag problem hai, alag limits ke saath.
- **Agar hume sirf aakhri bachcha chahiye to?** 1 fixed step ke saath ek jaana-maana formula hai, par har round alag step ke saath koi shortcut nahi: tumhe rounds khelne hi padte hain.

**Revision card:** baithe hue bachchon ko list me rakho, `idx` holder hai. Har round: `idx = (idx + reduce(s, m)) mod m`, jahan `reduce` 0 se `m - 1` deta hai; `kids[idx]` hatao; `idx` wahi rakho, nayi length ke barabar ho to 0 par wrap karo. `n ≤ 5000` ke liye O(n^2) theek hai.

**Circle me har step ko pehle current size se reduce karo, aur yaad rakho ki removal ke baad agla bachcha pehle se usi position par hai.**
