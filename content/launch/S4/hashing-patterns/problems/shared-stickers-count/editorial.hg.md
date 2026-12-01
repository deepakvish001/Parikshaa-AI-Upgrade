## Samasya

**Riya ke paas `n` stickers hain aur Kabir ke paas `m` stickers, har ek par ek player id. Twin page ke liye Riya ka 1 aur Kabir ka 1 sticker chahiye jinki id same ho, aur har sticker zyada se zyada 1 page par lag sakta hai. Wo sabse zyada twin pages print karo jo dono bhar sakte hain.**

```
Input:
5 6
4 7 4 9 4
4 9 9 4 4 2

Output:
4
```

Id 4: Riya ke paas 3 copies hain aur Kabir ke paas 3, to 3 pages. Id 9: Riya ke paas 1 hai aur Kabir ke paas 2, to sirf 1 page, kyunki Riya ka akela 9 ek hi baar lag sakta hai. Id 7 sirf Riya ki hai aur id 2 sirf Kabir ki, to wo koi page nahi banate. Kul `3 + 1 = 4` pages.

## Samasya samjho

Turant code par mat koodo. "Har sticker ek baar" wale shabd poori samasya uthaate hain, to unhe dheere padhte hain.

Kahaani: Kolkata me Riya aur Kabir dono cricket stickers jama karte hain, aur ek saajha album bana rahe hain. **Twin page** ek hi player ko do baar dikhata hai: Riya ke dher se 1 sticker aur Kabir ke dher se 1, **same id** ke saath. Jo sticker page par chipak gaya, wo gaya.

Jo hisse maayne rakhte hain:

- **Ek page har bachche ka 1 sticker jodta hai,** kabhi ek hi bachche ke 2 nahi.
- **Ids barabar honi chahiye.**
- **Har sticker zyada se zyada ek baar use hota hai.** Agar Riya ke paas id 9 ka 1 sticker hai aur Kabir ke paas 2, to id 9 ka sirf 1 page ban sakta hai.
- **Hume sabse zyada pages chahiye,** aur hum sirf wo number print karte hain.

To har id ke liye pages ki ginti us bachche se seemit hai jiske paas uski **kam** copies hain. Agar Riya ke paas ek id ki `ra` copies hain aur Kabir ke paas `kb`, to wo id **`min(ra, kb)` pages** deti hai. Aur alag ids kabhi ek hi sticker ke liye nahi ladti, to jawab saari ids par `min(ra, kb)` ka jod hai.

Hal ka dhaancha, hal jaanne se pehle:

```
count Riya's copies of every id -> count Kabir's copies -> for every id add the smaller count -> print
```

> **Note:** Jab samasya kahe "har item ek baar use ho sakta hai", to poochho: kya choices aapas me ladti hain? Yahan id 4 ka sticker sirf id 4 ke page par hi ja sakta hai, to ids swatantra hain aur har id ko akele hal kar sakte hain. Jab choices ladti hain, tab minimums ka seedha jod kaafi nahi hota.

### Input ke baare me sawaal

- Kitne stickers? **Har bachche ke paas 1 se 10^5 tak.** Lists ki lambai alag ho sakti hai.
- Id kitni badi? **1 se 10^9 tak.** Id se index hone wale array ke liye bahut badi, to hum map use karte hain.
- Kya ek list ke andar ids repeat ho sakti hain? **Haan, yahi to baat hai.** Repeats hi `min(ra, kb)` tay karte hain.
- Kya lists sorted hain? **Nahi.**

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jab koi id dono lists me na ho.
- Sabse bada jawab kya hai? **Zyada se zyada `min(n, m)`,** kyunki har page har bachche ka 1 sticker leta hai. Ye zyada se zyada 10^5 hai, to `int` kaafi hai.
- Kya koi choice karni hai? **Nahi.** Har id ke liye `min(ra, kb)` pages lena mumkin bhi hai aur sabse zyada bhi, to jawab ek hi number hai.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** Riya `4 7 4 9 4`, Kabir `4 9 9 4 4 2` → 4.

**Kyun ye example?** Isme ek id hai jahan dono ka count same hai (4), ek id jahan Kabir ke paas zyada hai (9), aur ids jo sirf 1 bachche ke paas hain (7 aur 2). Har tarah ki id ek baar maujood hai.

**Example 2:** Riya `5 5 5`, Kabir `5 8` → 1.

**Kyun ye example?** Riya ke paas 5 ki 3 copies hain, Kabir ke paas sirf 1. Jawab 1 hai, 3 nahi. Jo program Kabir ke akele 5 ko baar baar use hone deta hai wo yahan 3 print karta hai.

**Example 3:** Riya `6 6 3 3`, Kabir `6 6 6 3 1` → 3.

**Kyun ye example?** Ye dono taraf se seemit karta hai: id 6 ke liye Riya kam hai (3 ke saamne 2), id 3 ke liye Kabir kam hai (2 ke saamne 1). Jo program sirf "kya doosre bachche ke paas ye id hai bhi?" jaanchta hai wo 4 print karta hai, aur jo shared ids ginta hai wo 2.

Example 1 par index 0 se shuru karte hain aur haath se stickers jodte hain. Kabir ki list par baayein se chalo aur har sticker ke liye Riya ka same id wala unused sticker dhoondho:

- Kabir ka 4: Riya ke paas unused 4 hai (position 1). Use karo. Pages 1.
- Kabir ka 9: Riya ke paas unused 9 hai (position 4). Use karo. Pages 2.
- Kabir ka 9: Riya ka akela 9 use ho chuka. Koi page nahi.
- Kabir ka 4: Riya ke paas unused 4 hai (position 3). Use karo. Pages 3.
- Kabir ka 4: Riya ke paas unused 4 hai (position 5). Use karo. Pages 4.
- Kabir ka 2: Riya ke paas 2 nahi. Koi page nahi.

4 pages, minimums ke jod jitna hi. Yahi brute force hai: Kabir ke har sticker ke liye, unused match ke liye Riya ki poori list dhoondho.

Observations:

- **Sirf har id ke counts maayne rakhte hain,** positions nahi. Riya ka kaunsa 4 Kabir ke kaunse 4 ke saath jaata hai, isse kuch nahi badalta.
- **Har id ke liye jawab `min(ra, kb)` hai,** aur ids jud jaati hain.
- **Koi bhi match utha lena surakshit hai.** Jab Kabir ke sticker ko Riya ke dher me unused copy milti hai, use use karna kisi baad wale page ko nuksaan nahi pahuncha sakta, kyunki use sirf same id ke stickers use kar sakte the, aur wo sab barabar hain.
- **To hume har id ke counts chahiye, 10^9 tak ke numbers ke liye:** ek hash map.

### Brute force

```
used = all false
pages = 0
for each sticker y of Kabir:
    for i = 1 to n:
        if not used[i] and a[i] == y:
            used[i] = true, pages = pages + 1, stop this search
print pages
```

Saaf taur par sahi, aur yahi hamara `brute.py` hai: Riya ka har sticker use hone par mark hota hai, to kuch do baar use nahi hota. Par Kabir ke `m` stickers me se har ek ke liye ye Riya ke saare `n` scan kar sakta hai. `n = m = 10^5` aur kam matches ke saath ye lagbhag **10^10 steps** hai, 1 second se kahin aage.

### Optimal

Brute force ke andar ka scan sirf 1 sawaal poochhta hai: "Riya ke paas id `y` ki ab kitni unused copies hain?" Map iska jawab O(1) me deta hai.

To 1 pass me `left[x]` banao = id `x` wale Riya ke stickers ki ginti. Phir Kabir ki list par chalo. Id `y` wale sticker ke liye:

- agar `left[y] > 0`, Riya ki 1 copy use karo: `left[y] = left[y] - 1` aur `pages = pages + 1`;
- warna Kabir ke is sticker ka koi partner nahi bacha, aur hum use chhod dete hain.

Ye brute force wala hi greedy hai, par khoj scan ki jagah 1 map lookup hai.

Example 1 chalate hain. Riya ke counts: `left = {4: 3, 7: 1, 9: 1}`.

- Kabir ka 4: `left[4] = 3 > 0`. Ab `left[4] = 2`, pages 1.
- Kabir ka 9: `left[9] = 1 > 0`. Ab `left[9] = 0`, pages 2.
- Kabir ka 9: `left[9] = 0`. Chhodo.
- Kabir ka 4: `left[4] = 2 > 0`. Ab `left[4] = 1`, pages 3.
- Kabir ka 4: `left[4] = 1 > 0`. Ab `left[4] = 0`, pages 4.
- Kabir ka 2: 2 map me nahi hai, to `left[2]` 0 hai. Chhodo.

Hum 4 print karte hain.

**Ye sahi kyun hai?** Koi bhi id `x` fix karo. Riya ke paas `ra` copies hain aur Kabir ke paas `kb`. Kabir ki har copy Riya ki 1 copy leti hai jab tak bachi hain, to Kabir ki pehli `min(ra, kb)` copies page banati hain aur baaki chhoot jaati hain. Id `x` ke liye theek `min(ra, kb)` pages, jo us id ke liye sabse zyada mumkin hai. Ids kabhi ek doosre ke counts ko nahi chhooti, to total `min(ra, kb)` ka jod hai, sabse bada mumkin.

Ek doosra tareeka bhi hai jo kuch logon ko zyada saaf lagta hai: 2 maps banao, Riya ke liye `ra` aur Kabir ke liye `kb`, phir `ra` ki har id ke liye `min(ra[x], kb[x])` jodo (0 ke saath jab `x` `kb` me nahi). Ye wahi kaam karta hai. 1-map wala version memory bachata hai aur "khatam karte jao" pattern hai jo tumhe tab tab milega jab koi resource sirf ek baar kharch ho sakta hai.

Map me kaunsi list jaaye? Koi bhi chalegi, kyunki `min(ra, kb)` ko order se farak nahi padta. Par map me har alag id ki memory lagti hai, to agar 1 list bahut chhoti hai, chhoti wali gino aur lambi par chalo. Yahan `n = m = 10^5` ke saath isse koi farak nahi padta, aur hamare programs bas Riya ki list ginte hain.

Aur seedha array map se kab behtar hai? Agar ids zyada se zyada, maan lo, 10^6 hoti, to counts ka array `left[0..10^6]` bina hashing ke wahi kaam karta, aur kai guna tez hota. Yahan id 10^9 ho sakti hai, aur 10^9 counts ke array ko lagbhag 4 GB chahiye, 256 MB ki seema se kahin zyada. Yahi lesson ka niyam hai: values chhoti aur ghani hon to array, badi ya bikhri hon to map. Dono lists sort karna, jaise C program karta hai, teesra option hai: map ke liye koi extra memory nahi, O(n log n) time ki keemat par.

Ab lalchaane wale galat raaste.

Pehla hai **set use karna**. "Kya Riya ke paas ye id hai?" set wala sawaal lagta hai, to hum Riya ki ids ek set me daalte hain aur Kabir ke wo stickers ginte hain jinki id usme hai. Example 2 par Kabir ki list par chalte hue ye phir bhi 1 print karta hai. **Lekin ye galat jawab hai!** Example 1 par ye Kabir ke 4, 9, 9, 4, 4 ginta hai: 5 pages, jabki Riya ke paas id 9 ka sirf 1 sticker hai. Set yaad rakhta hai ki id hai, ye nahi ki kitni copies bachi hain. Seekh: jab items khatam hote hain, tumhe counts chahiye, maujoodgi nahi.

Doosra hai **shared ids ginna**: 2 sets ke intersection ka size. Example 1 par dono lists me ids 4 aur 9 hain, to ye 2 print karta hai. Par id 4 akele 3 pages bharti hai. Seekh: "wo kitni ids share karte hain" aur "wo kitne pairs bana sakte hain" alag sawaal hain; doosre ko multiplicities chahiye.

Teesra hai **sorted walk jo dono ko aage badhana bhool jaata hai**. Dono lists sort karo aur merge ki tarah saath chalo: ids barabar hon to page banao; warna chhoti id wala pointer aage badhao. Ye ek achha O(n log n) hal hai, aur hamara C program aise hi chalta hai. Par agar barabar ids par tum sirf Riya ka pointer badhate ho, to Kabir ka sticker wahin rehta hai aur Riya ki agli copy ke saath bhi pair ban jaata hai. Example 2 par ye 3 print karta hai: Kabir ka akela 5 3 pages par chipka. Har page **har** bachche ka 1 sticker use karta hai, to dono pointers aage badhne chahiye.

> **Note:** Kisi bhi "har item ek baar" hal ke liye jaldi wala test: 1 bachche ko ek id ki bahut copies do aur doosre ko bas 1. Jawab 1 hona chahiye. Phir bachchon ko adal-badal do. Dono dishaon me 1 aana chahiye, aur kai galat hal sirf ek me fail hote hain.

**C++: Riya ke counts map me, Kabir ke stickers unhe khatam karte hain.**

```cpp
unordered_map<long long, int> left;
left.reserve(2 * n + 1);
for (long long x : a) left[x]++;
int pages = 0;
for (int j = 0; j < m; j++) {
    auto it = left.find(b[j]);
    if (it == left.end() || it->second == 0) continue;
    it->second--;
    pages++;
}
cout << pages << "\n";
```

Check ke liye hum `find` use karte hain, `left[b[j]]` nahi. `left[y]` har us id ke liye count 0 wali entry bana deta jo Riya ke paas nahi hai, jo jawab ke liye nuksaandeh nahi par map ko bekaar keys se bhar deta hai.

**Java: wahi `merge` aur `getOrDefault` ke saath.**

```java
HashMap<Long, Integer> left = new HashMap<>(2 * n + 1);
for (long x : a) left.merge(x, 1, Integer::sum);
int pages = 0;
for (int j = 0; j < m; j++) {
    int c = left.getOrDefault(b[j], 0);
    if (c == 0) continue;
    left.put(b[j], c - 1);
    pages++;
}
System.out.println(pages);
```

`merge(x, 1, Integer::sum)` nayi key ke liye 1 rakhta hai aur purani me 1 jodta hai. `getOrDefault(y, 0)` us id ke liye 0 deta hai jo Riya ke paas kabhi nahi thi, to `null` check ki zaroorat nahi. Keys `Long` hain aur `b[j]` ek `long` hai, to wo match karte hain.

## Code likho

Plan: Riya ki copies gino, phir Kabir ke stickers unhe khatam karein. Sanity checks:

- Kya tum har id ke liye **count** store karte ho, sirf maujoodgi nahi?
- Kya page banne par count **ghataate** ho?
- Kya count 0 hone par Kabir ka sticker chhodte ho, bina negative gaye?
- Sorted walk me, kya barabar ids par **dono** pointers aage badhte hain?
- Kya koi id share na hone par jawab 0 hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs hash map se Riya ke counts banate hain aur Kabir ki list par chalte hue unhe kharch karte hain. C program `qsort` se dono lists sort karta hai aur unpar saath chalta hai, barabar ids par dono pointers aur warna chhota wala badhata hai.

## Jaancho aur seekho

Example 1 par code chalao aur Riya ke counts ko khatam hote dekho.

[[visual:stickers-dry-run]]

Kabir ka har sticker ya to Riya ki bachi copies me se 1 leta hai aur page banata hai, ya koi copy nahi paata aur chhoot jaata hai. Doosra 9 aur 2 chhoot jaate hain; baaki 4 stickers 4 pages banate hain.

**Time complexity:** average O(n + m): Riya ke stickers ginne ke liye 1 pass aur Kabir ke par 1 pass, har step 1 map operation. `n = m = 10^5` ke liye ye lagbhag 2 · 10^5 operations hain, jabki brute force lagbhag 10^10 leta hai. Sorting wala version O(n log n + m log m) hai.

**Space complexity:** Riya ki ids ke map ke liye O(n).

Dilchasp observations:

- **2 lists ke beech barabar value se pairs = counts ke `min` ka jod.** Kam copies wala bachcha har id tay karta hai.
- **Swatantra ids greedy ko surakshit banati hain.** Koi bhi unused match kisi doosre jitna hi achha hai.
- **Set multiplicity kho deta hai.** Jab bhi items khatam hote hon, counts use karo.
- **Minimums ke jod ke liye chhoti list par chalna kaafi hai,** par kisi bhi list par chalna wahi jawab deta hai.
- **Jawab kabhi `min(n, m)` se aage nahi jaata.** Ye kisi bhi output par muft ka sanity check hai.

Humne kaise test kiya:

- Brute force ne, jo used stickers ek ek karke mark karta hai, har chhota test jaancha.
- Jin tests me 1 bachche ke paas ek id ki bahut copies hain aur doosre ke paas kam, wo set lookup aur sirf 1 pointer badhane wala sorted walk dono dishaon me pakadte hain.
- Dono taraf repeat hone wali ids wale tests alag shared ids ginna pakadte hain.
- Riya ke liye odd ids aur Kabir ke liye even ids wale tests ka jawab 0 hai.
- Jin tests me Kabir ki list Riya ki list shuffle karke bani hai, unka jawab `n` hai, sabse bada mumkin.
- `n = m = 10^5` aur kam matches wale tests brute force se lagbhag 10^10 steps karwaate hain.

Aam galtiyan:

- Count map ki jagah set use karna.
- Alag shared ids ginna.
- Count ghataana bhoolna, ya use negative jaane dena.
- Sorted walk me match par sirf 1 pointer badhana.

Is chapter ki related samasyaein: `matching-jersey-pairs` (1 list ke andar barabar values ke pairs), `poster-words-from-clippings` (words ke saath wahi "counts khatam karo" idea, aur ek jawab jo pehla missing word batata hai), aur `tiffin-pair-earliest` (target tak jodne wale pairs, pehli positions ke map ke saath).

Interview follow-ups:

- **Agar shared ids ki list bhi chahiye, har id utni baar jitne pair banaye?** Wahi walk: har baar page banne par `y` ko output list me jodo.
- **Agar 3 bachche hon aur page ko har ek ka 1 sticker chahiye?** Har id ka jawab 3 counts ka `min` ban jaata hai.
- **Agar Riya ki list bahut badi ho aur memory me fit na ho, par Kabir ki ho jaaye?** Uski jagah Kabir ki list gino aur Riya ki list usme se stream karo. Minimums ke jod ko farak nahi padta ki kaunsi taraf gini gayi.
- **Agar page ko Riya ke same id ke 2 stickers aur Kabir ka 1 chahiye?** Tab id `x` `min(ra / 2, kb)` pages deti hai, integer division ke saath.

**Revision card:** Riya ki ids `left` me gino; Kabir ki har id `y` ke liye: agar `left[y] > 0`, use ghataao aur ek page jodo. Jawab = ids par `min(ra, kb)` ka jod. O(n + m). Jaal: set (counts nahi), alag shared ids, sorted walk jo sirf 1 pointer badhata hai.

**Jab har item ek baar use ho sakta hai, use gino, kharch karo, aur chhote dher ko faisla karne do.**
