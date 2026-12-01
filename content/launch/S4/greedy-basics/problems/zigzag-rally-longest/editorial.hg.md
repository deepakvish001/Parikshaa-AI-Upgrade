## Samasya

**Ek road par checkpoints ki oonchaiyan `h[1..n]` di hain. Sabse zyada checkpoints chuno, unka order rakhte hue, taaki chune hue checkpoints ke beech ke steps baari baari strictly upar aur strictly neeche jaayein. Print karo ki kitne chun sakte ho.**

```
Input:
8
3 8 8 5 2 6 9 4

Output:
5
```

Oonchaiyan `3, 8, 2, 9, 4` chuno. Steps hain `3 → 8` upar, `8 → 2` neeche, `2 → 9` upar aur `9 → 4` neeche: wo baari baari upar aur neeche jaate hain. 6 checkpoints chunne ka koi tareeka nahi, isliye jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Statement chhota hai, par isme lagbhag har shabd jawab badal deta hai, to pehle ise tod kar dekhte hain.

- **Hum chunte hain, kaat-te nahi.** Chune hue checkpoints ka road par ek doosre ke bagal me hona zaroori nahi. Hum kisi ko bhi skip kar sakte hain. Sirf unka **order** road ka order rehna chahiye. Arrays ki bhasha me, hum ek **subsequence** chunte hain, subarray nahi.
- **Step 2 chune hue checkpoints ke beech hota hai jo ek ke baad ek aate hain.** Wo **upar** jaata hai agar doosra strictly ooncha hai, aur **neeche** agar strictly neecha hai.
- **Steps baari baari badalte hain.** Upar, neeche, upar, neeche, ... ya neeche, upar, neeche, upar, .... Pehla step kisi bhi taraf ja sakta hai; uske baad har step par direction palatni chahiye.
- **Barabar oonchaiyan chunaav me padosi nahi ho saktin.** 8 metre se 8 metre ka step na upar hai na neeche, to wo pattern tod deta hai. Barabar oonchaiyan phir bhi dono chuni ja sakti hain agar chunaav me unke beech kuch neecha ya ooncha baitha ho: `5, 8, 5` theek hai.
- **Akela 1 checkpoint ginta hai.** Usme koi step hi nahi, to kuch toot nahi sakta. Jawab hamesha kam se kam 1 hai.
- **Hum sirf number print karte hain,** checkpoints nahi. Ye maayne rakhta hai: kai alag chunaavon ki lambai sabse achhi ho sakti hai, aur hume unme se ek chunna nahi padta.

> **Note:** Interview me aise problem ke pehle sawaal hain "kya main elements skip kar sakta hoon?" aur "barabar values ke saath kya hota hai?". Same shabdon wale subarray problem aur subsequence problem ke hal bilkul alag hote hain, aur barabar values ka niyam aadhe edge cases tay karta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and h[1..n] -> walk the road once -> print 1 number
```

Abhi hume nahi pata ki walk kya karta hai, par input, output aur kaam ki kism hum jaan chuke hain.

### Input ke sawaal

- Kitne checkpoints? **1 se 2 · 10^5 tak.** To `n = 1` ho sakta hai, aur upar ke kinaare par O(n^2) idea bahut slow hai.
- Checkpoint kitna ooncha? **0 se 9000 metre tak.** Oonchaiyan poore numbers hain, aur 0 allowed hai.
- Kya 2 checkpoints ki oonchai same ho sakti hai? **Haan,** road par bagal bagal bhi. Poore flat stretches ho sakte hain.
- Kya har checkpoint ki oonchai same ho sakti hai? **Haan.** Tab jawab 1 hai.
- Kya input sorted hai? **Nahi.** Par sanyog se ho sakta hai, aur sorted road ek kaam ka test hai: wo sirf chadhti hai.

### Output ke sawaal

- Kya print hota hai? **1 integer, sabse achhe chunaav ki lambai.**
- Sabse chhota jawab kya hai? **1,** jab saari oonchaiyan barabar hon (ya `n = 1`).
- Sabse bada jawab kya hai? **`n`,** jab road khud har step par upar aur neeche jaati hai, jaise `0 9000 0 9000 ...`.
- Kya overflow ho sakta hai? **Nahi.** Jawab zyada se zyada `2 · 10^5` hai, to seedha `int` kaafi hai. Oonchaiyan bhi chhoti hain.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch roads dekhte hain aur haath se jawab nikaalte hain.

**Example 1:** `3 8 8 5 2 6 9 4` → `5`.

**Kyun ye example?** Isme ek flat step hai (`8 8`), 2 steps ki ek utraai (`8 5 2`), 2 steps ki ek chadhaai (`2 6 9`) aur aakhir me ek step neeche. Road ke har kism ka tukda isme ek baar aata hai, aur phir bhi ye itna chhota hai ki dimaag me rakh sako.

**Example 2:** `4 4 4 4 4` → `1`.

**Kyun ye example?** Ye bina kisi step wala case hai. Koi bhi 2 chune hue checkpoints same oonchai par hain, to sabse achha chunaav ek akela checkpoint hai. Jo hal apna count "pehle step ke liye" 2 se shuru karta hai wo yahan fail hota hai.

**Example 3:** `1 5 7 6 6 9` → `4`.

**Kyun ye example?** Ye sabse natural greedy idea ko todne ke liye bana hai, jaise abhi dekhenge. Chadhaai `1 5 7` ki 2 sambhav chotiyan hain, 5 aur 7, aur unme se sirf ek achha stop hai.

**Example 4:** `1 3 3 1` → `3`.

**Kyun ye example?** Pahaadi ki choti flat hai: 3 metre par 2 checkpoints. Unme se koi bhi apne dono padosiyon se ooncha nahi, phir bhi road wahan saaf mudti hai. `1, 3, 1` chuno.

Chalo index 0 se shuru karte hain aur Example 1 ko haath se, dheere wale tareeke se karte hain, taaki dikhe ki achha chunaav kaisa dikhta hai.

- `3` se shuru karo. Koi bhi chunaav pehle checkpoint se shuru ho sakta hai, kyunki agar chunaav baad me shuru ho to hum hamesha aage `3` jodne ki koshish kar sakte hain; dekhte hain kya ye chalta hai.
- Aage, `8` `3` se ooncha hai: pehla step upar jaata hai. Ab tak chunaav: `3, 8`.
- Phir `8`: barabar, to ye `8` ke baad nahi aa sakta. Skip.
- `5` `8` se neecha hai: ek step neeche. Chunaav: `3, 8, 5`.
- `2` `5` se neecha hai: phir neeche. Par ab hume **upar** wala step chahiye. Kya `2` skip karein? Ruko. Agar humne `5` ki jagah `2` chuna hota, to chunaav `3, 8, 2` bhi sahi hota, aur uska aakhri stop **neecha** hai. Neeche talle se chadhna aasaan hai. To hum `5` ko `2` se **badal** dete hain. Chunaav: `3, 8, 2`.
- `6` `2` se ooncha hai: ek step upar. Chunaav: `3, 8, 2, 6`.
- `9` `6` se ooncha hai: phir upar. Wahi trick: `6` ko `9` se badlo, ek oonchi choti. Chunaav: `3, 8, 2, 9`.
- `4` `9` se neecha hai: ek step neeche. Chunaav: `3, 8, 2, 9, 4`. Lambai 5.

Observations:

- **Sirf mod maayne rakhte hain.** Oonchaiyon ko line graph ki tarah draw karo. Achhe stops wo jagah hain jahan road direction badalti hai: har chadhaai ki choti aur har utraai ka talla, aur saath me bilkul pehla aur bilkul aakhri checkpoint.
- **Flat steps kuch nahi karte.** `8 8` bilkul ek akele `8` jaisa bartaav karta hai. Jo checkpoint apne pichhle ke barabar hai use hum skip kar sakte hain aur kuch nahi badalta.
- **Chadhaai ke andar sabse ooncha point sabse achha stop hai.** Jab road upar jaati rehti hai, aakhri stop ko uske saath upar khisakna chahiye. Utraai ke sabse neeche point ke liye bhi yahi sach hai.
- **Kam se kam O(n).** Har oonchai jawab badal sakti hai (ek badli hui oonchai ek mod bana ya mita sakti hai), to hume sab padhni padengi.

### Ek lalchane wala greedy aur uska counter-example

Lesson ne kaha tha: greedy par bharosa karne se pehle use todne ki koshish karo. To chalo wo greedy likhte hain jo zyaadatar log pehle aazmaate hain, aur use test karte hain.

**Lalchane wala greedy:** "Road par chalo. Aakhri **chuni hui** oonchai aur agli zaroori direction yaad rakho. Jis pal koi checkpoint aakhri chune hue se zaroori direction me jaaye, use le lo; baaki sab skip karo." Ye theek lagta hai: achha stop dikhte hi le lo, aur kabhi peeche mat dekho.

Ise Example 3, `1 5 7 6 6 9` par chalao:

- `1` lo. Pehle step ke liye koi bhi direction theek hai.
- `5 > 1`: upar. `5` lo. Ab hume 5 se **neeche** wala step chahiye.
- `7`: 5 se neecha nahi. Skip.
- `6`: 5 se neecha nahi. Skip.
- `6`: 5 se neecha nahi. Skip.
- `9`: 5 se neecha nahi. Skip.

Ye `2` print karta hai. **Lekin ye galat jawab hai!** Chunaav `1, 7, 6, 9` me 4 stops hain: upar, neeche, upar. Greedy ne pehli chadhaai ki choti ke roop me `5` pakad liya, aur 5 se neeche jaane ka koi raasta nahi, kyunki baad ka har checkpoint 5 se ooncha hai. Uski jagah 7, chadhaai ki asli choti, lene se 6 tak neeche wale step ki jagah bachti hai.

**Seekh: greedy ka matlab "jo pehli cheez fit ho wo le lo" nahi hai. Jis chunaav par wo tikta hai wo aisa hona chahiye jo future ke liye sabse zyada jagah chhode. Yahan iska matlab: jab road chadhti rahe, aakhri stop ko uske saath upar khisakao.**

Ek doosri, chupi hui galti bhi hai jo log "mod gino" jaan lene ke baad karte hain.

**Doosra galat idea:** "Mod wo checkpoint hai jo apne dono padosiyon se ooncha ho, ya dono se neecha. Unhe gino aur dono siron ke liye 2 jodo." Example 4, `1 3 3 1` par, pehle `3` ke padosi `1` aur `3` hain: wo dono se ooncha nahi. Doosre `3` ke padosi `3` aur `1` hain: wo bhi dono se ooncha nahi. To ye 0 mod ginta hai aur `0 + 2 = 2` print karta hai. **Lekin ye galat jawab hai!** Jawab 3 hai: `1, 3, 1`. **Seekh: flat stretch padosi wale test se mod chhupa leta hai. Steps ki directions compare karo, flat steps skip karke, padosiyon ki oonchaiyan nahi.** Aur isi idea ko poori flat road ke liye ek special case bhi chahiye, jahan "siron ke liye 2 jodo" galat hai.

### Brute force

Safe tareeka ek table hai. Har checkpoint `i` ke liye maano

- `up[i]` = sabse lambe sahi chunaav ki lambai jo **`i` par khatam** hota hai aur `i` me **upar** wale step se aata hai,
- `down[i]` = wahi, par `i` me **neeche** wale step se khatam.

Akela checkpoint lambai 1 ka chunaav hai, to dono 1 se shuru hote hain. Phir har pichhle checkpoint `j < i` ke liye:

- agar `h[j] < h[i]`, step `j → i` upar jaata hai, to `up[i] = max(up[i], down[j] + 1)`: upar wale step se pehle hume aisa chunaav chahiye jo neeche jaate hue khatam hua (ya ek akela checkpoint);
- agar `h[j] > h[i]`, step neeche jaata hai, to `down[i] = max(down[i], up[j] + 1)`;
- agar `h[j] == h[i]`, kuch nahi: wo step allowed nahi.

Jawab dono tables ki sabse badi value hai.

```
for i = 0 .. n-1:
    up[i] = down[i] = 1
    for j = 0 .. i-1:
        if h[j] < h[i]: up[i] = max(up[i], down[j] + 1)
        if h[j] > h[i]: down[i] = max(down[i], up[j] + 1)
answer = max over all up[i], down[i]
```

Ye saaf taur par sahi hai: ye har stop ke liye har sambhav pichhla stop aazmaata hai, to kuch nahi chhootta. Isse modon ke baare me koi chaalaki nahi chahiye, jo ise fast hal ka achha checker banata hai.

Ye kitna slow hai? Andar wala loop `0 + 1 + ... + (n - 1) = n(n - 1) / 2` baar chalta hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` comparisons hain. 10^9 simple steps per second par bhi ye 1 second ki limit ke saamne 20 seconds hain, aur iska hamara C++ version bade tests par 15 seconds me bhi khatam nahi hota. Kuch hazaar checkpoints ke liye ye theek hai.

Barbaadi kahan hai? Har `i` ke liye table **saare** pichhle checkpoints ko dekhti hai, par haath ke run ne dikhaya ki sirf 1 number maayne rakhta hai: aakhri stop ki oonchai, jise hum chal rahi chadhaai ya utraai ke sabse extreme point par rakhte hain.

### Optimal

Ye raha greedy shabdon me.

1. 1 stop se shuru karo: pehla checkpoint.
2. Road par doosre checkpoint se chalo. Jis checkpoint ki oonchai apne pichhle ke barabar hai use skip karo: flat step.
3. Warna pichhle checkpoint se step upar ya neeche jaata hai. Uski direction ko `s` kaho (upar ke liye `1`, neeche ke liye `-1`), aur `last` rakho, aakhri non-flat step ki direction (jab tak aisa step na ho tab tak `0`).
4. Agar `s != last`, road ne direction badli hai (ya pehli baar hil rahi hai): **1 stop jodo** aur `last = s` set karo.
5. Agar `s == last`, road usi taraf chalti hai: stops ki ginti wahi rehti hai, aur aakhri stop is checkpoint par **khisak** jaata hai, jo zyada extreme hai.

Aakhir me count hi jawab hai. Dhyaan do ki kuch bhi tay karne ke liye hume stops ki oonchaiyon ki zaroorat nahi: road ke har step ki direction kaafi hai. Step 5 ka "khisakna" sirf ye badalta hai ki agar stops print karne hote to hum kaunsa checkpoint print karte.

Chalo ise Example 1, `3 8 8 5 2 6 9 4` par chalaate hain:

| step | kahan se → kahan | direction | badli? | count |
|---|---|---|---|---|
| 1 | 3 → 8 | upar | haan (pehli) | 2 |
| 2 | 8 → 8 | flat | skip | 2 |
| 3 | 8 → 5 | neeche | haan | 3 |
| 4 | 5 → 2 | neeche | nahi, 2 par khisko | 3 |
| 5 | 2 → 6 | upar | haan | 4 |
| 6 | 6 → 9 | upar | nahi, 9 par khisko | 4 |
| 7 | 9 → 4 | neeche | haan | 5 |

Jawab 5 hai, jaisa haath ke run ne paaya. Example 3, `1 5 7 6 6 9` par: upar (count 2), upar (khisko), neeche (count 3), flat, upar (count 4). Jawab 4 hai, aur stops hain `1, 7, 6, 9`. Example 2 me har step flat hai, to count 1 hi rehta hai. Example 4, `1 3 3 1` par: upar (2), flat, neeche (3). Flat choti koi pareshaani nahi deti, kyunki hum steps compare karte hain, padosi nahi.

Yahi baat doosre tareeke se: flat steps hatao, road ko **runs** me kaato, jahan run sabse lamba aisa stretch hai jo sirf chadhta hai ya sirf utarta hai. Agar `m` runs hain, to jawab `m + 1` hai. Agar koi run hi nahi (poori flat road), to jawab 1 hai. Example 1 me 4 runs hain (`3 8`, `8 5 2`, `2 6 9`, `9 4`), to jawab 5 hai.

**Greedy sahi kyun hai? Hissa 1: exchange argument.** Koi bhi sabse achha chunaav lo aur uske ek stop ko dekho, maano stop `x` jo road ki ek chadhaai ke beech me baitha hai, aur maano chunaav `x` me upar aata hai aur phir usse neeche jaata hai. `T` us chadhaai ki choti hai, jo road par `x` ke baad aati hai aur oonchi hai. `x` ko `T` se exchange karo:

- Stop me aane wala step ab bhi upar jaata hai: `x` se pehle wala stop `x` se neecha tha, aur `x < T`, to wo `T` se bhi neecha hai. Aur wo road par ab bhi `T` se pehle hai.
- Stop se nikalne wala step ab bhi neeche jaata hai: agla stop `y` `x` se neecha tha. Kyunki `x < T`, `y` `T` se bhi neecha hai. Kya `y` road par ab bhi `T` ke baad hai? `x` aur `T` ke beech road sirf chadhti hai, to wahan har checkpoint `x` se ooncha hai, jabki `y` `x` se neecha hai. To `y` us stretch me nahi: wo `T` ke baad aata hai.
- Koi aur step nahi badalta, aur lambai wahi rehti hai.

To naya chunaav sahi hai aur utna hi lamba. Ulte case me bhi yahi exchange chalta hai: jis stop par chunaav neeche aata hai aur phir upar jaata hai, wo apne aas paas ki utraai ke sabse neeche point par chala jaata hai. Ise baar baar karo, aur **har sabse achhe chunaav ko aise chunaav me badla ja sakta hai jiske andar wale stops road ke mod hain**, wahi kism ke stops jo greedy leta hai. Isiliye "aakhri stop ko zyada extreme oonchai par khisakao" safe hai: ye chunaav ko kabhi bura nahi banata, aur yahi wo kadam hai jo lalchane wala greedy bhool gaya. Hissa 2 dikhata hai ki koi bhi chunaav greedy se zyada stops nahi le sakta.

**Greedy sahi kyun hai? Hissa 2: koi chunaav `m + 1` ko nahi hara sakta.** Exchange dikhata hai ki greedy ek achhi shakal wale sabse achhe chunaav jitna achha hai. Chalo ek chhote ginti wale argument se seedha ye bhi jaanch lein ki koi bhi chunaav zyada lamba nahi ho sakta.

`k` stops wala koi bhi sahi chunaav lo. Usme `k - 1` steps hain, baari baari direction me. Chunaav ka ek step dekho, stop `p` se stop `q` tak, upar jaata hua. Road par `p` aur `q` ke beech kam se kam 1 road step aisa hona chahiye jo upar jaata hai, kyunki road neeche se shuru hoti hai aur oonchi khatam hoti hai. Aisa ek road step mark karo. Chunaav ke har step ke liye yahi karo: har ek ko apni direction me, apne road stretch ke andar, ek marked road step milta hai. Marked road steps road ke order me hain, aur ek ke baad ek aane wale 2 marked steps ki directions **alag** hain. Road ke ek run ki sirf 1 direction hoti hai, to ek ke baad ek aane wale 2 marked steps same run me nahi ho sakte, aur kyunki runs road par ek ke baad ek aate hain, har marked step ka run pichhle wale ke run ke strictly baad aata hai. To `k - 1` marked steps `k - 1` alag runs me baithte hain. Runs sirf `m` hain, to `k - 1 ≤ m`, yaani `k ≤ m + 1`.

Greedy theek `m + 1` tak pahunchta hai: pehla checkpoint aur har run ka aakhri checkpoint. Chadhaai ka aakhri checkpoint us chadhaai me apne se pehle ke har point se ooncha hai, agli utraai ka aakhri checkpoint us choti se neecha hai, aur aise hi aage, to ye chunaav sach me baari baari badalta hai. **Greedy lambai `m + 1` ka chunaav hai, aur kuch bhi isse lamba nahi: ye optimal hai.**

**"Aage hi rehta hai" wala nazariya.** Ise ek race ki tarah bhi dekh sakte ho. Road ka koi bhi prefix padhne ke baad, greedy ke paas us prefix ka sabse bada sambhav count hai, aur us count wale saare chunaavon me uske paas apni direction me sabse extreme aakhri stop hai: chadhaai ke baad sabse ooncha, utraai ke baad sabse neecha. Same count aur kam extreme aakhri stop wala chunaav baaki road par kabhi behtar nahi kar sakta, kyunki jo bhi step uske liye khula hai wo greedy ke liye bhi khula hai. To road ke kisi bhi point par greedy kabhi peeche nahi hota.

> **Note:** Proof ki shakal par dhyaan do. Exchange argument jawab deta hai "kya greedy ka kadam safe hai?" (haan: use andar swap karna kabhi nuksaan nahi karta). Ginti wala argument jawab deta hai "kya koi zyada chaalaak cheez jeet sakti hai?" (nahi: ek upper bound hai, aur greedy us tak pahunchta hai). Bahut se greedy proofs ko dono hisse chahiye, ya unme se 1 itna mazboot jo doosre ko bhi dhak le.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar dabbon ka yahan kya matlab hota? O(n log n) sorting ya binary search ka ishaara deta, par sorting road ka order mita deti hai, jo poora problem hi hai. O(n) ka matlab har checkpoint par O(1) kaam ke saath 1 pass, aur mod hume yahi dete hain: har checkpoint apne pichhle se ek baar compare hota hai. Kyunki hume har oonchai padhni hi hai, O(n) sabse achha sambhav hai.

## Code likho

Agar modon ki ginti saaf hai, to code ek chhota loop hai. Pehle sanity checks:

- Kya count 1 se shuru hota hai, taaki `n = 1` aur poori flat road 1 print karein?
- Kya flat step (`h[i] == h[i - 1]`) direction nikaalne se pehle skip hota hai?
- Kya pehla non-flat step 1 jodta hai? Jodta hai agar `last` 0 se shuru ho, jo 1 aur -1 dono se alag hai.
- Kya comparison road ke **pichhle checkpoint** `h[i - 1]` se hai, aakhri chune hue stop se nahi? (Khisakte stop ke saath dono same direction dete hain, par road ke padosi se compare karna aasaan hai aur galti ki gunjaaish kam hai.)
- Kya `last` sirf direction badalne par update hota hai? (Har baar update karna bhi nuksaan nahi karta, kyunki value wahi hai.)
- Kya input tez padha ja raha hai? 2 · 10^5 numbers zyada nahi, par slow input buri aadat hai.

**C++.**

```cpp
int count = 1;   // the first checkpoint is always chosen
int last = 0;    // direction of the last chosen step: 1 up, -1 down, 0 none yet
for (int i = 1; i < n; i++) {
    if (h[i] == h[i - 1]) continue;   // a flat step is neither up nor down
    int s = h[i] > h[i - 1] ? 1 : -1;
    if (s != last) {
        count++;
        last = s;
    }
}
cout << count << "\n";
```

Oonchaiyan aaram se `int` me aati hain, aur count bhi. Reference code `end` bhi rakhta hai, aakhri stop ki oonchai, taaki dry run stop ko khisakte hue dikha sake; ye jawab nahi badalta.

**Java.**

```java
int count = 1;   // the first checkpoint is always chosen
int last = 0;    // direction of the last chosen step: 1 up, -1 down, 0 none yet
for (int i = 1; i < n; i++) {
    if (h[i] == h[i - 1]) continue;   // a flat step is neither up nor down
    int s = h[i] > h[i - 1] ? 1 : -1;
    if (s != last) {
        count++;
        last = s;
    }
}
System.out.println(count);
```

Java version wahi loop hai. Ye oonchaiyan chhoti `In` class se padhta hai (`StringTokenizer` ke saath ek `BufferedReader`), jo 2 · 10^5 numbers ke liye kaafi tez hai. `Scanner` bhi yahan pass ho jaata, par wo itna slow hai ki bade inputs par chot kare, to uski aadat na daalna behtar hai.

**Brute force ke khilaaf test karo.** Har greedy ke liye stress test likhna faayde ka hai: `n` 10 tak aur oonchaiyan `0..3` me random roads banao (chhoti oonchaiyan bahut flat steps aur bahut mod deti hain), har ek par greedy aur up/down table chalao, aur pehle farak par ruko. "Pehla pick rakho" wala greedy kuch hi koshishon me fail hota hai, aur padosi wala mod test bhi, kyunki chhoti oonchaiyon se flat chotiyan aam ho jaati hain.

[[code-tabs]]

C version to array store bhi nahi karta: wo sirf pichhli oonchai aur aakhri direction rakhta hai, to O(1) memory use karta hai. JavaScript version saare numbers ek saath padhta hai aur unpar isi tarah chalta hai.

## Jaancho aur seekho

Chalo code ko Sample 1, `3 8 8 5 2 6 9 4` par chalaate hain. Hum har step ki direction, count, aur road par khisakte aakhri stop ki oonchai dekhte hain.

[[visual:ghat-rally-dry-run]]

Steps dete hain: upar (count 2), flat (skip), neeche (count 3), neeche (stop 2 par khisakta hai), upar (count 4), upar (stop 9 par khisakta hai), neeche (count 5). Program 5 print karta hai.

**Time complexity:** O(n). Har checkpoint apne pichhle se ek baar compare hota hai, aur har comparison O(1) hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^5` steps hain, up/down table ke `2 · 10^10` ke saamne.

**Space complexity:** C++, Java aur Python versions me oonchaiyan rakhne ke liye O(n), aur O(1) extra. C version dikhata hai ki array bhi zaroori nahi.

Dilchasp observations:

- **Ek subsequence problem, bina kuch chune hal hua.** Hum kabhi tay nahi karte ki kaunse checkpoints lene hain; direction ke badlaav ginna kaafi hai. Chunaav maujood hai (pehla checkpoint, mod, aakhri checkpoint), par use sirf proof ko chahiye.
- **Safe greedy kadam future ke liye sabse zyada jagah rakhta hai.** Chadhaai ki choti sabse achha stop hai kyunki wo agle neeche wale step ko sabse aasaan banati hai. "Sabse zyada jagah bachi" hi wo sawaal hai jo kisi bhi greedy chunaav ke baare me poochhna hai.
- **Flat steps dikhte hi nahi.** Apne pichhle ke barabar checkpoint ko mitane se jawab kabhi nahi badalta. Aisa "pehle compress karo" kadam aksar greedy ko kehna aasaan bana deta hai.
- **Jawab 1 + runs ki ginti hai.** Data ki tasveer se nikla aisa formula aksar greedy problem ki asli baat hota hai.
- **Yahan DP aur greedy ek hi jawab dete hain.** Up/down table general auzaar hai (S7 isi par banta hai); greedy wo hai jo tab bachta hai jab tum dekhte ho ki sirf extreme aakhri stop maayne rakhta hai.

Humne kaise test kiya:

- Up/down table ne har chhota test jaancha, jisme `0..2` oonchaiyon wali bahut si roads bhi hain, jahan flat steps aur mod har jagah hain.
- Chhote steps me lambi chadhaaiyan aur utraaiyan "pehla pick lo aur kabhi mat badlo" greedy ko pakadti hain.
- Flat chotiyan aur flat talle padosi wale mod test ko pakadte hain.
- Poori flat road (2 · 10^5 checkpoints wali bhi) 2 se shuru hone wale count ko pakadti hai.
- 2000 aur 2 · 10^5 checkpoints ka perfect zigzag sabse bada jawab, `n`, deta hai.
- 2 · 10^5 random checkpoints O(n^2) table ko time limit se bahut aage chala dete hain.

Aam galtiyan:

- Chadhaai ke pehle stop par tik jaana, use choti tak khisakne dene ki jagah.
- `h[i - 1] < h[i] > h[i + 1]` se mod jaanchna, jo flat chotiyan aur flat talle chhod deta hai.
- Count 2 se shuru karna, taaki poori flat road 2 print kare.
- Flat step ko direction ka badlaav maanna, ya flat step par `last` ko 0 kar dena, jo ek hi chadhaai ko do baar ginta hai: `1 2 2 3` 2 ki jagah 3 print karega.
- Problem ko subarray (lagaataar) problem samajhna.

Is chapter ke related problems: `stepping-stones-reach-end` (ek aur 1-pass greedy jo ek akeli sabse achhi value rakhta hai, sabse door ki pahunch), `most-balanced-slices` ("aage hi rehta hai" se saabit kiya gaya greedy cut) aur `fewest-hops-to-shore` (layers wala greedy jahan brute force bhi O(n^2) hai).

Interview follow-ups:

- **Stops bhi print karo.** Reference ki tarah `end` rakho: direction badle to naya stop push karo; same direction ho to aakhri push kiya stop overwrite karo. Agar unique list chahiye to tie rule jodo, jaise "flat choti par plateau ka pehla checkpoint lo".
- **Agar chunaav me barabar padosi allowed hote to?** Tab problem strict modon ka nahi rehta, aur tumhe tay karna padega ki flat step ke liye "baari baari upar aur neeche" ka kya matlab hai. "Flat na upar na neeche" ke saath, ye wahi problem hai.
- **Kitne alag sabse achhe chunaav hain?** Ye ginti ka sawaal hai. Ginti ke liye up/down table jaisa DP chahiye, lambai ki jagah counts ke saath; akela greedy gin nahi sakta.
- **Road ek loop hai.** Tab aakhri checkpoint ke baad pehla aata hai. Circle ke chaaron taraf runs gino; agar loop sirf flat nahi, to runs ki ginti even hai, aur jawab runs ki wahi ginti hai.
- **Bahut se sawaal "checkpoints `l..r` par sabse achha chunaav" ka jawab do.** `l..r` ke andar mod road ki tay property hai, to modon ka prefix count pehle se nikaal lo, aur 2 sire jodo. `l` ya `r` ko kaatne wale flat stretches ka dhyaan rakho.

**Revision card:** flat steps skip karo; direction ka har badlaav gino; jawab = 1 + runs ki ginti; O(n); exchange se safe (chadhaai ki choti chadhaai ke andar ke kisi bhi stop ki jagah le sakti hai); jaal: chadhaai ka pehla pick, flat chotiyan, sab flat = 1.

**Greedy par bharosa karne se pehle use ek chhote example se todne ki koshish karo; jab wo toote, poochho ki kaunsa chunaav future ke liye sabse zyada jagah chhodta, aur greedy se wahi rakhwao.**
