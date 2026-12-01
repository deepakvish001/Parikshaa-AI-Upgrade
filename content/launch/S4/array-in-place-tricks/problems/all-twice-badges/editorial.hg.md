## Samasya

**`n` card scans diye hain, har ek 1 se `n` tak ka number, jahan har number zyada se zyada do baar aata hai. Jo numbers do baar aate hain unhe badhte order me print karo, ya `NONE` agar koi nahi hai.**

```
Input:
8
6 2 8 6 2 4 1 5

Output:
2 6
```

Cards 6 aur 2 dono do baar scan hue. Cards 8, 4, 1 aur 5 ek baar scan hue, aur 3 aur 7 kabhi nahi. 6 ka doosra scan 2 ke doosre scan se pehle aata hai, par jawab badhte order me chahiye, to hum `2 6` print karte hain.

## Samasya samjho

Turant code par mat koodo. Statement ki systematic padhaai ek minute leti hai aur ek galat submission bachaati hai.

Key hisse:

- **`n` scans** hain, aur har scan **1 se `n` tak** ka card number hai. Is chapter ke baaki problems ki tarah, iska matlab **har value `n` size ke array ke ek cell ka naam le sakti hai**: value `v` index `v - 1` ke saath jaati hai.
- Har number **zyada se zyada do baar** aata hai. Ye input ka vaada hai, aur ye kaam aasaan banata hai: number ya to gayab hai, ek baar dikha, ya do baar dikha. Teesri baar ki chinta nahi.
- Har repeat number hum **ek baar** print karte hain, har scan par nahi.
- Output **badhte order** me hai, jo wo order nahi jisme scans repeats ko dikhate hain. Ye zaroori hai.
- Agar kuch repeat nahi hota, to hum **`NONE`** print karte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read c -> for each scan: has this card been seen before? if yes, it is a repeat -> sort the repeats -> print (or NONE)
```

> **Note:** Jab problem "zyada se zyada do baar" jaisi koi seema ka vaada kare, to khud se poochho ki wo kyun hai. Aksar wahi kisi seedhi trick ko chalne deti hai. Yahan iska matlab hai har number ke liye 1 bit, "dikha ya nahi", har repeat ko theek ek baar pakadne ke liye kaafi hai.

### Input ke baare me sawaal

- Kitne scans? **1 se 10^5 tak.**
- Card numbers kis range me hain? **1 se `n` tak.**
- Ek number kitni baar aa sakta hai? **0, 1 ya 2 baar.** 3 kabhi nahi.
- Kya list sorted hai? **Nahi.** Scans us order me aate hain jisme log andar aaye.

### Output ke baare me sawaal

- Kya koi repeat na ho, aisa ho sakta hai? **Haan.** Tab har number ek baar aata hai, scans ek permutation hain, aur hum `NONE` print karte hain.
- Zyada se zyada kitne repeats? **`n / 2`,** kyunki har ek 2 scans leta hai.
- Kis order me? **Badhte.** Milne ka order nahi.

Chhote sawaal, par har ek code badalta hai. Range hume index trick deti hai, "zyada se zyada do baar" har number ke liye 1 bit deta hai, aur "badhta order" batata hai ki hume sort karna hoga ya jawab index order me padhna hoga.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `6 2 8 6 2 4 1 5` → `2 6`.

**Kyun ye example?** Isme 2 repeats hain, "galat" order me mile: 6 pehle milta hai, par 2 pehle print hona chahiye. Isme ek scan (index 1 wala 2) bhi hai jo apna hi cell mark karta hai, aur baad ke scans jo pehle se mark hue cells padhte hain. Ye itna chhota hai ki haath se follow ho jaaye.

**Example 2:** `5 3 1 4 2` → `NONE`.

**Kyun ye example?** Koi repeat nahi. Ye special output check karta hai.

**Example 3:** `4 4 1 1 5 5` → `1 4 5`.

**Kyun ye example?** Har number do baar aata hai, aur repeats 4, 1, 5 ke order me milte hain. Jo program sort karna bhoolta hai wo `4 1 5` print karta hai.

Sabse seedha sahi idea ek **count array** hai: `v` ke har scan par `count[v]` 1 badhta hai, phir har wo `v` jiska `count[v] == 2` hai, 1 se `n` tak, print hota hai. Ye O(n) time aur O(n) extra memory hai, aur yahan har test pass karta hai. Interviewer ke agle sawaal ki ummeed rakho: **"Kya O(1) extra space me kar sakte ho?"**

`all-missing-badges` ki tarah, array apne marks khud rakh sakta hai. Number `v` cell `v - 1` ka maalik hai, aur us cell ka **sign** record kar sakta hai ki "`v` dikh chuka hai". Cell ke number ka size kabhi nahi badalta, to use ab bhi `abs` se padh sakte hain. Naya hissa ye hai ki cell dekhne par hum kya karte hain:

- Agar cell `v - 1` **positive** hai, to ye `v` ka **pehla** scan hai. Cell ko negative banao.
- Agar cell `v - 1` **pehle se negative** hai, to `v` pehle dikh chuka, to ye `v` ka **doosra** scan hai. `v` ko repeat ki tarah likh lo.

Chalo Example 1 par index 0 se shuru karte hain. Array `a = [6, 2, 8, 6, 2, 4, 1, 5]` hai.

- `i = 0`: `v = 6`. Cell 5 me 4 hai, positive: 6 ka pehla scan. Use -4 banao. `a = [6, 2, 8, 6, 2, -4, 1, 5]`.
- `i = 1`: `v = 2`. Cell 1 me 2 hai, positive: 2 ka pehla scan. Use -2 banao. Is scan ne apna hi cell mark kiya, jo theek hai: hum use pehle hi padh chuke.
- `i = 2`: `v = 8`. Cell 7 me 5 hai: 8 ka pehla scan. Use -5 banao. `a = [6, -2, 8, 6, 2, -4, 1, -5]`.
- `i = 3`: `v = 6`. Cell 5 -4 hai, negative: **6 ka doosra scan**. Repeats: `[6]`.
- `i = 4`: `v = 2`. Cell 1 -2 hai, negative: **2 ka doosra scan**. Repeats: `[6, 2]`.
- `i = 5`: `a[5]` -4 hai, 6 ke pehle scan ki wajah se. Yahan ka card `abs(-4) = 4` hai. Cell 3 me 6 hai: 4 ka pehla scan. Use -6 banao.
- `i = 6`: `v = 1`. Cell 0 me 6 hai: 1 ka pehla scan. Use -6 banao.
- `i = 7`: `a[7]` -5 hai, to `v = 5`. Cell 4 me 2 hai: 5 ka pehla scan. Use -2 banao.

Repeats `6, 2` ke order me mile. Sort karne par wo `2 6` hain, jo jawab hai.

`i = 5` aur `i = 7` ko dekho. Jo cells humne padhe wo pehle ke scans ne mark kiye the. `abs` ke bina `v` -4 aur -5 hota, aur hum array ke bahar index karte.

Observations:

- **Har value ek cell ka naam leti hai,** to "dikha" yaad rakhne ke liye har value ka 1 sign bit kaafi hai.
- **`v` ka doosra scan wo pehla mauka hai jab uska cell negative milta hai.** Kyunki koi number 3 baar nahi aata, ye aakhri mauka bhi hai, to har repeat theek ek baar likha jaata hai.
- **Milne ka order doosre scans ka order hai,** jiska numbers ke order se koi lena-dena nahi. Jawab ko sort karna hoga, ya index order me ikattha karna hoga.
- **Mark hue cells me ab bhi unke numbers hain,** bas minus sign ke saath. Har padhaai `abs` se honi chahiye.

### Brute force

Sabse seedha idea har number ko poori list scan karke ginta hai.

```
for x = 1 to n:
    count = 0
    for i = 1 to n:
        if c[i] == x: count = count + 1
    if count == 2: print x
if nothing printed: print NONE
```

Ye saaf taur par sahi hai, aur kyunki `x` 1 se `n` tak jaata hai, output pehle se badhta hua hai. Ye kitna slow hai? Inner loop me koi early exit nahi, kyunki hume poori ginti chahiye. To ye theek `n · n` comparisons karta hai: **`n = 10^5` ke liye 10^10**. C++ me bhi ye kai seconds hain, aur Java me 2 second ki limit se kahin zyada. Chhote tests par ye theek hai, aur hamara `brute.py` iski jagah count array use karta hai, seedha O(n) idea.

> **Note:** Double loop likhne se pehle, sabse bade input par 2 loops ki lambai guna karo. Agar guna lagbhag 10^8 se 10^9 ke upar hai, to idea pass nahi hoga, code kitna bhi chhota ho.

### Optimal

Sign marking, jaise haath wale run me, phir ek sort:

```
twice = empty list
for i = 0 to n - 1:
    v = abs(a[i])
    if a[v - 1] < 0:
        add v to twice
    else:
        a[v - 1] = -a[v - 1]
sort twice
print twice (or NONE if empty)
```

**Ye sahi kyun hai?** Koi bhi number `v` lo. Agar wo kabhi scan nahi hua, to koi value `v` ke saath cell `v - 1` ko kabhi nahi dekhta, to `v` kabhi nahi judta. Agar wo ek baar scan hua, to wo scan cell ko positive paata hai (kisi ne mark nahi kiya, kyunki har mark cell ke apne number ka scan karta hai) aur mark karta hai, to `v` nahi judta. Agar wo do baar scan hua, to pehla scan cell mark karta hai aur doosra use negative paata hai, to `v` theek ek baar judta hai. Har padhaai `abs` use karti hai, to har scan apne cell ke mark hone ke baad bhi apne sach wale card number ki tarah dikhta hai. Sort repeats ko badhte order me rakhta hai.

Keemat pass ke liye O(n) hai, plus `k` repeats sort karne ke liye O(k log k). Kyunki `k ≤ n / 2`, sabse bure case me ye O(n log n) hai, jo `n = 10^5` ke liye tez hai.

Ab lalchaane wale galat raaste.

Pehla hai **padhte waqt `abs` bhoolna**. `v = a[i]` likhna natural lagta hai, kyunki hum "card padh rahe hain". Example 1 par ye `i = 5` tak theek chalta hai, jahan `a[5]` -4 hai. **Lekin ye galat jawab deta hai!** `v = -4` ke saath program `a[-5]` dekhta hai. C++ me ye vector ke bahar hai: undefined behaviour, jo crash kar sakta hai, kachra padh sakta hai, aur kam se kam wo repeat chhod dega jo use milna chahiye tha. Java me ye exception phenkta hai. Python me ye sabse chupa hua hai, kyunki `a[-5]` aakhir se ek valid index hai, to program chalta hai aur chupchaap kuch galat print karta hai. Seekh: **jab array mark karna shuru kar do, to har padhaai ko mark hatana hoga**.

Doosra galat raasta hai **milne ke order me print karna**. Repeats unke doosre scans ke order me nikalte hain. Example 1 par wo `6 2` hai, aur Example 3 par `4 1 5`. Dono galat hain. Ise chookna aasaan hai kyunki kai chhote tests sanyog se repeats badhte order me hi dhoondh lete hain. Seekh: jab statement output ka order de, to check karo ki tumhari list ka order kahan se aata hai.

Teesra galat raasta brute force hai: sahi, par limit par 10^10 comparisons.

> **Note:** In-place marking input array badalta hai. Agar caller ko baad me wo chahiye, to aakhir me 1 pass jodo: `a[i] = abs(a[i])`. Interview me poochhe jaane se pehle hi iska zikr karo. "O(1) extra space" ek sauda hai: tumne input ke sign bits ko apni memory ki tarah use kiya.

Kya sort se bach sakte hain? Haan, marking ke **offset** version se. Sign ki jagah, `v` ke har scan par cell `v - 1` me `n` jodo: `a[(a[i] - 1) % n] += n`. Asli card ab bhi `(a[i] - 1) % n + 1` hai. Pass ke baad, ek cell me uska asli number plus `n` guna uski ginti hai. Kyunki asli zyada se zyada `n` hai, cell theek tab **`2n` se bada** hai jab uska number do baar scan hua. Cells ko index se scan karo aur un cells ke liye `i + 1` print karo: output bina sort ke badhta hua hai, kul O(n). Yahan sabse badi cell value `n + 2n = 3n = 3 · 10^5` hai, to `int` safe hai; offset trick sirf tab overflow karti hai jab gintiyan badi ho sakti hain.

Dono versions pass hote hain. Sign version wo hai jo zyaadatar log yaad rakhte hain, aur sort sasta hai; offset version dikhata hai ki tum order muft me le sakte ho.

**C++: sign marking, `abs` se padho, phir sort.**

```cpp
vector<int> twice;
for (int i = 0; i < n; i++) {
    int v = abs(a[i]);
    if (a[v - 1] < 0) twice.push_back(v);
    else a[v - 1] = -a[v - 1];
}
sort(twice.begin(), twice.end());
if (twice.empty()) cout << "NONE\n";
else {
    for (size_t k = 0; k < twice.size(); k++)
        cout << twice[k] << (k + 1 < twice.size() ? ' ' : '\n');
}
```

`twice` list khud output hai, to wo O(1) extra space me nahi gini jaati.

**Java: wahi, `Math.abs` aur ek prefix par `Arrays.sort` ke saath.**

```java
int[] twice = new int[n / 2 + 1];
int k = 0;
for (int i = 0; i < n; i++) {
    int v = Math.abs(a[i]);
    if (a[v - 1] < 0) twice[k++] = v;
    else a[v - 1] = -a[v - 1];
}
Arrays.sort(twice, 0, k);
StringBuilder out = new StringBuilder();
for (int j = 0; j < k; j++) {
    if (j > 0) out.append(' ');
    out.append(twice[j]);
}
if (k == 0) out.append("NONE");
System.out.println(out);
```

Zyada se zyada `n / 2` numbers repeat ho sakte hain, to `n / 2 + 1` boxes kaafi hain. `Arrays.sort(twice, 0, k)` sirf bhara hua hissa sort karta hai.

## Code likho

Agar haath wala run saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya har scan `abs(a[i])` se padha jaata hai?
- Kya positive cell mark hota hai, aur negative cell ka matlab "doosra scan" hai?
- Kya har repeat ek baar likha jaata hai (haan, kyunki koi number 3 baar nahi aata)?
- Kya print karne se pehle repeats sort hote hain?
- Kya list khaali hone par `NONE` print hota hai?
- JavaScript me, kya sort numbers compare karta hai, `(x, y) => x - y`, strings nahi?

[[code-tabs]]

Saare 5 programs har card ke pehle scan ko uska cell negative karke mark karte hain, jab cell pehle se negative mile to card likh lete hain, har scan `abs` se padhte hain, repeats sort karte hain, aur unhe ya `NONE` print karte hain. JavaScript `sort` ko number comparator deta hai, kyunki default sort 10 ko 9 se pehle rakh dega.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur pehle aur doosre scans dekhte hain.

[[visual:mess-card-dry-run]]

6 pehle scans 6 cells mark karte hain. 2 scans apne cells pehle se negative paate hain, aur wahi repeats hain, 6 phir 2. Sort use `2 6` bana deta hai.

**Time complexity:** O(n + k log k), jahan `k` repeats ki ginti hai: scans par 1 pass, phir zyada se zyada `n / 2` numbers ka sort. Offset version O(n) hai. `n = 10^5` ke liye ye ek million kadmon se kaafi kam hai, brute force ke theek 10^10 ke saamne.

**Space complexity:** Output list ke alawa O(1) extra, kyunki marks input ke signs me rehte hain. `n` size ka count array O(n) extra hai aur utna hi accha pass hota hai; tests farak nahi dekh sakte. Jab interviewer kam memory maange, tab in-place version dikhana hai.

Dilchasp observations:

- **"Zyada se zyada do baar" hi 1 bit ko kaafi banata hai.** Agar 3 copies allowed hon, to teesra scan bhi negative cell paayega aur number phir report karega.
- **Pakadne ka pal doosra scan hai.** Isiliye milne ka order doosre scans ka order hai.
- **Marking ka matlab har baad wali padhaai ko mark hatana hoga.** `abs` padhne ka hissa hai, extra nahi.
- **Sort ya index order, ek chuno.** Sign bit sort karwata hai; offset ginti jawab ko index order me padhne deti hai.
- **Wahi dhaancha dono badge problems hal karta hai.** Ek baar dikhna cell ko negative chhodta hai; gayab numbers positive cells hain, aur repeats wo cells hain jo negative mile.

Humne kaise test kiya:

- Count array wale brute force ne har chhota test check kiya.
- Jin tests me doosre scans numbers ke ghatte order me aate hain wo gayab sort pakadte hain.
- Bahut repeats wale tests baad ke scans se mark hue cells padhwaate hain, jo gayab `abs` pakadta hai.
- 0 repeats wale tests `NONE` check karte hain; `n / 2` repeats wale tests sabse lamba jawab dete hain.
- 10^5 scans wale tests counting brute force se 10^10 comparisons karwate hain.
- Chhote tests jahan scan apna hi cell mark karta hai, ya jahan 2 scans saath-saath hain, seedhe cases check karte hain.

Aam galtiyan:

- Marking shuru hone ke baad `a[i]` bina `abs` ke padhna.
- Repeats ko milne ke order me print karna.
- Repeat number ko do baar print karna, har scan par ek, jab input zyada copies allow kare.
- JavaScript me numbers ko strings ki tarah sort karna.
- `NONE` ki jagah khaali line print karna.
- Har number ko saare scans scan karke ginna, jo O(n^2) hai.

Is chapter ke related problems: `all-missing-badges` (wahi marking, par un cells ko batana jo kabhi mark nahi hue), `cyclic-sort-roll-calls` (har value ko swaps se index `v - 1` par rakhna), aur `duplicate-by-cycle-walk` (array ko bilkul badle bina repeat number dhoondhna, use linked list maan kar).

Interview follow-ups:

- **Agar ek number 3 ya zyada baar aa sakta to?** Sign ki sirf 2 haalatein hain. Repeat tabhi likho jab cell ko "repeated" banao, jaise offset version se: `2n` se upar wale cells ke liye `i + 1` print karo, jiska matlab ginti 2 ya zyada hai, aur cells 64-bit rakho, kyunki `n` ki ginti cell ko `n + n · n` jitna bada kar deti hai.
- **Agar array badalna mana ho to?** Count array use karo (O(n) memory), ya ek copy sort karo. Agar theek 1 number repeat hota hai, to Floyd ka cycle walk use O(1) space me bina badlaav ke dhoondh leta hai, jo `duplicate-by-cycle-walk` hai.
- **Agar values 1 se `n` tak na hon to?** Index trick ko wahi range chahiye. Warna hash set use karo, ya sort karke padosiyon ko compare karo.
- **Kya usi pass me gayab numbers bhi list kar sakte ho?** Haan. Marking ke baad, jo cells ab bhi positive hain wo gayab numbers hain, bilkul `all-missing-badges` ki tarah.
- **Input sort karke padosiyon ko compare kyun nahi?** Wo O(n log n) me chalta hai aur repeats badhte order me deta hai, par wo bhi array badalta hai, aur marking pass se slow hai.

**Revision card:** `v = abs(a[i])`; agar `a[v - 1] < 0` to `v` repeat hai, warna `a[v - 1]` negate karo. Repeats sort karo, ya `NONE` print karo. O(n + k log k), O(1) extra. Jaal: `abs` nahi, milne ka order.

**Pehli baar dikhna value ke apne cell me ek nishaan chhodta hai, aur doosri baar dikhna use pakad leta hai: `abs` se padho, "zyada se zyada do baar" ka vaada yaad rakho, aur jo mila use sort karo.**
