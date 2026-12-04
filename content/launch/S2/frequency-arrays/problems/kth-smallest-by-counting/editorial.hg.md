## Samasya

**Hume `n` parcel ke wazan milte hain, har ek `0` se `1000000` ke beech, aur zyada se zyada `50` sawaal `k`. Har sawaal ke liye `k`-th sabse halke parcel ka wazan lautana hai, barabar wazan wale parcels ko ek-ek karke ginte hue, function `kthSmallestValues(a, ks)` ke andar.**

```text
Input                Output
7 3                  1
4 1 4 0 9 4 1        4
3 6 1                0
```

Sabse halke se sabse bhaari tak ki line me parcels `0 1 1 4 4 4 9` hain. Jagah `3` par `1` hai, jagah `6` par `4` hai, aur jagah `1` par `0` hai.

Ye wazan ek courier hub ke hain. Ek dukaan aksar ek hi size ke kai box bhejti hai, isliye wahi wazan baar-baar aata hai. Ye koi chhoti baat nahi hai. Yahi poori samasya hai.

## Samasya samjho

Turant hal par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galtiyan kam hongi. System simple hai: statement dheere-dheere padho, use hisson me todo, input aur output ke baare me chhote sawaal poochho, aur tab jaakar kisi tareeke ke baare me socho.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do chhote jawab, "kya repeats gine jaate hain?" aur "wazan kitna bada ho sakta hai?", poora tareeka tay kar dete hain. Jo candidate ye pehle minute me poochh leta hai, wo baad me das minute bachata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **wazan** milte hain. Unme se kai barabar ho sakte hain.
- Ek sawaal `k` ek **line me jagah** poochhta hai. Har parcel ko sabse halke se sabse bhaari tak line me rakho, phir jagah `k` padho. Jagah `1` se shuru hoti hai, `0` se nahi.
- Barabar wazan wale parcels **ek-ek karke** gine jaate hain. `0 0 5` me jagah `1` aur `2` dono par `0` hai. Ye zaroori hai: hum `k`-th **alag** wazan nahi poochh rahe.
- **Unhi** wazan par `50` tak sawaal hain. Sawaalon ke beech wazan kabhi nahi badalte.
- Jawab **sawaalon ke kram** me print hote hain, har line me ek.

Ek baar phir "line" shabd dekho. Hume line banani nahi hai. Hume bas us line ki **jagah `k` padhni hai**. "Banana" aur "padhna" ka ye chhota sa fark hi wo jagah hai jahan ek tez tareeka chhipa hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    // prepare something from a, once
    // for every k in ks, find the weight at place k
    return answers;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (wazan aur sawaal), bahar kya aata hai (har sawaal ka ek wazan), aur ki kaam do hisson me bantta hai: **kuch ek baar hota hai**, aur **kuch har sawaal ke liye**. Jab ek problem me fixed data par bahut sawaal hon, to ye batwara lagbhag hamesha key hota hai.

Input padhne aur jawab print karne wala code hamare liye pehle se likha hua hai. Hum use baad me phir dekhenge, kyunki tez input padhna apne aap me ek skill hai.

### Wazan wale array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 parcel hai.
- Kitna lamba ho sakta hai? **10^5 parcels tak.**
- Kya sorted hai? **Nahi**. Wazan usi kram me aate hain jis kram me parcels aaye.
- Kya wazan dohra sakte hain? **Haan**, aksar. Samasya ka dil yahi hai.

### Har wazan ke baare me sawaal

- Kya wazan negative ho sakta hai? **Nahi**.
- Kya ye `0` ho sakta hai? **Haan**. Khaali lifafe ka wazan `0` hai, to box `0` ek asli box hai.
- Sabse bada wazan kya hai? **1000000.** Itna chhota ki har wazan ka ek box ban sake.

> **Note:** Ye sawaal chhote hain, par har jawab tareeka badal sakta hai. Agar wazan `10^9` tak jaate, to har wazan ke ek box ke liye lagbhag 4 GB memory chahiye hoti, aur hume alag auzaar chahiye hota. Agar wazan negative ho sakte, to `cnt[x]` ek galat index hota. Ye limits sajaawat nahi hain. Ye hamare liye tareeka chun deti hain.

### Sawaalon ke baare me sawaal

- Kitne? **Zyada se zyada 50.**
- Kya `k` `1` ho sakta hai? **Haan**: sabse halka parcel.
- Kya `k` `n` ho sakta hai? **Haan**: sabse bhaari parcel.
- Kya `k` `n` se bada, ya `0`, ho sakta hai? **Nahi**. To har sawaal ka jawab hai, aur hume kabhi "nahi mila" print nahi karna padta.
- Kya ek hi `k` do baar poochha ja sakta hai? **Haan**. Har sawaal ka jawab alag se dena hai.

### Output ke baare me sawaal

- Har sawaal ka ek wazan, apni line me, usi kram me jis kram me sawaal diye gaye.
- Har jawab input ka hi koi wazan hai. Hum kabhi naya number nahi banate.
- Jawab zyada se zyada `1000000` hai, to ek seedha `int` kaafi hai. Hum jo doosre numbers jodenge wo parcels ki ginti hain, zyada se zyada `n = 10^5`. 64-bit type ki zaroorat nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ke liye hum parcels ki line sabse halke se sabse bhaari tak likhte hain, taaki jawab aankh se padh sakein. Ye lines final tareeke ka hissa nahi hain. Ye hamari **answer key** hain, taaki hum har idea ko sach se jaanch sakein.

### Example 1: repeat wala sabse chhota example

```text
weights 0 0 5,  k = 1 2 3
line:   0 0 5   ->  0 0 5
```

**Kyun ye example?** Ye repeat wala sabse chhota example hai. Jagah `1` aur `2` dono par `0` hai. Agar hamara tareeka har wazan ko ek hi baar ginta hai, to wo yahin toot jaata hai. Isme wazan `0` bhi hai, jise log aksar asli wazan maanna bhool jaate hain.

### Example 2: random jaisa dikhne wala example

```text
weights 4 1 4 0 9 4 1,  k = 3 6 1
line:   0 1 1 4 4 4 9   ->  1 4 0
```

**Kyun ye example?** Ye random jaisa dikhta hai, isme aise wazan hain jo ek baar (`0` aur `9`), do baar (`1`) aur teen baar (`4`) aate hain, aur wazan `0` bhi hai. Jagah `3` **aakhri** `1` hai, aur jagah `6` **aakhri** `4` hai. Inhi "aakhri copy" wali jagahon par off-by-one galti dikhti hai. Sawaal sorted kram me bhi nahi hain, to jo tareeka tabhi chalta hai jab `k` badhta jaaye, wo yahan fail ho jaayega.

### Example 3: saare parcels barabar

```text
weights 7 7 7 7 7,  k = 1 5
line:   7 7 7 7 7   ->  7 7
```

**Kyun ye example?** Har parcel ka wazan ek jaisa hai, to har jagah `7` hai. Jo tareeka alag wazan ginta hai, use sirf ek wazan milta hai aur `k = 5` ka koi jawab nahi milta. "Distinct" wali galti pakadne ka ye sabse sasta test hai.

### Example 4: wahi sawaal do baar

```text
weights 10 20 30,  k = 3 3
line:   10 20 30   ->  30 30
```

**Kyun ye example?** Ek hi sawaal do baar, aur `k = n`. Doosra jawab pehle par tika nahi hona chahiye. Jo bhi variable sawaal badal deta hai aur reset karna bhool jaata hai, wo yahan pakda jaayega.

### Kaunsa example rakhein?

Haath se chalane ke liye hum doosra example, `4 1 4 0 9 4 1` aur sawaal `3 6 1`, lenge. Hum ise isliye chunte hain kyunki isme har sawaal ka jawab hai, wazan `0` hai, wazan 1, 2 aur 3 baar dohrate hain, aur kuch sawaal kisi wazan ki aakhri copy par girte hain. Ye chhota bhi hai: 7 parcels dimaag me rakhna aasan hai, aur itna chhota nahi ki koi galti chhup jaaye.

Achha example itna bada nahi hota ki haath se na chale, aur itna chhota nahi ki bekaar ho. Agar hum aisa example chunein jisme har wazan alag hai, to repeats ke baare me kuch nahi seekhte.

Kuch observations:

- Jawab input ka ek wazan hai, aur input ka kram maayne nahi rakhta. Sirf ye ki **har wazan ke kitne parcels hain**.
- Jagah `k` tab aati hai jab hum `k` parcels paar kar lete hain. Agar hum wazan ko halke se bhaari ki taraf chalein aur paar kiye parcels ka **running total** rakhein, to jawab wo pehla wazan hai jahan total `k` tak pahunchta hai.
- Saare sawaal unhi wazan par hain. To wazan se jo kuch taiyaar karein, wo **ek baar bana kar** saare `50` sawaalon me use ho sakta hai.
- Hume kam se kam saare `n` wazan padhne hi padenge, kyunki koi bhi ek jawab badal sakta hai. To koi bhi tareeka `O(n)` se tez nahi ho sakta.

### Brute force

Chalo index 0 se sabse seedhe idea ke saath shuru karte hain, jo hum haath se karte: jagah `k` dhoondhne ke liye sabse halka parcel nikaalo, phir agla sabse halka, aur aise hi, `k` baar. Jo aakhri nikala, wahi jawab hai.

`4 1 4 0 9 4 1` par `k = 3` ke saath:

- Nikaalo 1: sabse halka `0` hai. Bache: `4 1 4 9 4 1`.
- Nikaalo 2: sabse halka `1` hai. Bache: `4 4 9 4 1`.
- Nikaalo 3: sabse halka `1` hai. Bache: `4 4 9 4`. Humne `3` parcels nikaale, aur aakhri `1` tha. Jawab `1`.

C++ me:

```cpp
int kthByTakingOut(vector<int> left, int k) {
    int light = 0;
    for (int step = 0; step < k; step++) {
        auto it = min_element(left.begin(), left.end());
        light = *it;
        left.erase(it);
    }
    return light;
}
```

Java me:

```java
static int kthByTakingOut(ArrayList<Integer> left, int k) {
    int light = 0;
    for (int step = 0; step < k; step++) {
        int best = 0;
        for (int i = 1; i < left.size(); i++)
            if (left.get(i) < left.get(best)) best = i;
        light = left.remove(best);
    }
    return light;
}
```

Ye sahi hai, aur repeats ko bina soche sambhal leta hai, kyunki har copy ek alag parcel hai. Par ye kitna tez hai?

Har nikaalne me bache hue har parcel ko dekhna padta hai. Hamare 7 parcels par `k = 6` ke liye lists me 7, 6, 5, 4, 3 aur 2 parcels hain, to ek sawaal ke liye hum `7 + 6 + 5 + 4 + 3 + 2 = 27` parcels dekhte hain. Aam taur par ek sawaal ka kharch `n + (n - 1) + ... + (n - k + 1)` ke aas-paas hai, jo lagbhag `n * k` hai. `n = 10^5` aur `k = 10^5` par ye jod `5000050000` hai, yaani lagbhag `5 * 10^9` baar dekhna, **ek** sawaal ke liye. 50 sawaalon ke liye lagbhag `2.5 * 10^11`. Judge zyada se zyada lagbhag `10^8` se `10^9` simple steps prati second chalne deta hai. Ye **bahut dheema** hai.

Brute force ka time complexity worst case me `O(q * n * k)` hai, aur space `O(n)` hai, wazan ki copy ke liye.

> **Note:** Brute force samay ki barbaadi nahi hai. Ye hume ek aisa tareeka deta hai jo saaf taur par sahi hai. Baad me, jab hamare paas tez tareeka ho, to chhote inputs par usse brute force se milaate hain. Use likho, examples par jaancho, aur rakh lo.

Ek achha beech ka tareeka bhi hai: wazan ko ek baar **sort** karo, aur jagah `k` ka jawab `s[k - 1]` do. Sort `O(n log n)` leta hai, aur uske baad har sawaal `O(1)`. `n = 10^5` ke liye ye sirf lagbhag `1.7 * 10^6` steps hain. Ye ek asli, achha hal hai (library sort S3 me aata hai), aur hum doosron ko jaanchne ke liye isi ko reference jawab banate hain. Ye hume ek kaam ki baat bhi sikhata hai: **sorted line hi answer key hai, aur har tez idea us sorted line ko bina poora sort kiye padhne ka ek tareeka hai.** Yahan chhote wazan hume ye saada `O(n)` me karne ka raasta dete hain.

Aur behtar kya ho sakta hai? Chalo time ke dibbon ke baare me sochte hain:

- `O(n log n)` aam taur par sorting hota hai (ya heap, jab hume baar-baar minimum ya maximum chahiye). Sorting parcels ki line seedhe bana deta, aur hum abhi dekh chuke hain ki wo chalta hai.
- `O(n)` ka matlab ek pass, jisme har step `O(1)` hai: ek set, ek hash table, ya table ki tarah use hua array.
- `O(log n)` binary search hai, jise sorted data chahiye.
- `O(n + top)` ka matlab ginne ke liye ek pass aur sambhav values par ek walk. Count array hume yahi deta hai, aur wazan itne chhote hain ki ye chal sakta hai.

> **Note:** Pehle se mat tay karo ki kaunsa idea chalega. Har wo idea likho jo limits me fit hota hai, phir har ek ko apne example par try karo. Interview me list zor se bolo. Isse dikhta hai ki tumhe auzaar pata hain, aur interviewer aksar khud bata deta hai ki use kaunsa chahiye.

### Optimal

Brute force baar-baar poochhta hai "ab sabse halka parcel kaunsa bacha?". **Count array** har wazan ke liye ye ek saath bata deta hai. `top + 1` boxes banao, jahan `top` sabse bada wazan hai, aur har parcel ke liye `cnt[x] += 1` karo. Ab box `v` batata hai ki kitne parcels ka wazan theek `v` hai.

Hamare example me `top = 9`, to hum 10 boxes banate hain. Ginne ke baad:

```text
v:    0 1 2 3 4 5 6 7 8 9
cnt:  1 2 0 0 3 0 0 0 0 1
```

Boxes ko left se right padho, aur tum parcels ki line padh rahe ho: ek `0`, do `1`, teen `4`, ek `9`. **Count array ko chhote se bade ki taraf chalna, sorted line par box-by-box chalna hai, use banaye bina.** Count array chhote roop me likhi hui sorted line hai.

Ab jagah `k`. Boxes par `0` se chalo aur `run` rakho, yaani humne kitne parcels paar kiye. Box `v` par hum wazan `v` ke saare `cnt[v]` parcels paar karte hain, to `run += cnt[v]`. Jis pal `run >= k` ho jaaye, jagah `k` isi box ke andar hai, aur jawab `v` hai.

#### Worked example A: sample, saare 3 sawaal

Chalo haath se chalate hain, box `0` se, `k = 3` ke liye:

- `v = 0`: `run = 0 + 1 = 1`. `1 >= 3`? Nahi.
- `v = 1`: `run = 1 + 2 = 3`. `3 >= 3`? Haan. Jawab `1`.

`k = 6` ke liye, phir se `run = 0` se shuru karke:

- `v = 0`: `run = 1`. Nahi.
- `v = 1`: `run = 3`. Nahi.
- `v = 2` aur `v = 3`: `cnt = 0`, `run` `3` hi rehta hai. Nahi.
- `v = 4`: `run = 3 + 3 = 6`. `6 >= 6`? Haan. Jawab `4`.

`k = 1` ke liye:

- `v = 0`: `run = 1`. `1 >= 1`? Haan. Jawab `0`.

Jawab `1 4 0` hain. Ye wahi hain jo humne haath se line `0 1 1 4 4 4 9` me padhe, aur program ke asli output se bhi milte hain.

Wahi kahani ek table me. Har row ek box hai, aur aakhri column me us box ko jodne ke baad ka running total hai:

| v | cnt[v] | run after adding |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 2 | 3 |
| 2 | 0 | 3 |
| 3 | 0 | 3 |
| 4 | 3 | 6 |
| 5 to 8 | 0 | 6 |
| 9 | 1 | 7 |

Ab har sawaal aakhri column me ek khoj hai. Jagah `3`: pehli row jahan total kam se kam `3` hai wo `v = 1` hai. Jagah `6`: pehli row jahan total kam se kam `6` hai wo `v = 4` hai. Jagah `1`: pehli row jahan total kam se kam `1` hai wo `v = 0` hai. Aakhri total `7 = n` hai, jaisa hona chahiye, kyunki har parcel theek ek baar paar hota hai.

#### Worked example B: sabse bhaari wazan wala sample

Doosra sample `1000000 0 1000000 1000000 0` hai, sawaal `2 3` ke saath. Line `0 0 1000000 1000000 1000000` hai, to expected output `0 1000000` hai. Yahan `top = 1000000`, to hum `1000001` boxes banate hain, aur unme se sirf 2 bhare hain: `cnt[0] = 2` aur `cnt[1000000] = 3`.

`k = 2` ke liye: `v = 0` par `run = 2`, aur `2 >= 2`, to jawab `0` hai. 2nd parcel box `0` ka **aakhri** parcel hai. Isiliye stop rule `>=` hona chahiye.

`k = 3` ke liye: `v = 0` par `run = 2`, aur `2 >= 3` galat hai. Boxes `1` se `999999` khaali hain aur `0` jodte hain, to `run` `2` hi rehta hai. `v = 1000000` par `run = 2 + 3 = 5`, aur `5 >= 3`, to jawab `1000000` hai. 3rd parcel agle bhare box ka **pehla** parcel hai.

Ye example do baatein dikhata hai. Pehli, jawab bilkul aakhri box me ho sakta hai, to walk ko `top` tak pahunchne dena chahiye. Doosri, yahan lagbhag saare boxes khaali hain. Jawab phir bhi sahi hai, kyunki khaali boxes `0` jodte hain. C++ ya Java me unhe chalna kul lagbhag `5 * 10^7` steps leta hai, jo theek hai; Python code unhe skip karta hai (neeche Note dekho).

#### Worked example C: do bhaari groups

`2 2 2 9 9 9` lo, sawaal `3 4 6` ke saath. Line `2 2 2 9 9 9` hai, aur expected output `2 9 9` hai. Count array me `top = 9` hai, `cnt[2] = 3` aur `cnt[9] = 3`, aur baaki saare boxes `0` hain.

- `k = 3`: boxes `0` aur `1` khaali hain, `run = 0`. `v = 2` par `run = 3`, aur `3 >= 3`. Jawab `2`. 3rd parcel aakhri `2` hai.
- `k = 4`: `v = 2` par `run = 3`, aur `3 >= 4` galat hai. Boxes `3` se `8` khaali hain. `v = 9` par `run = 6`, aur `6 >= 4`. Jawab `9`. 4th parcel pehla `9` hai.
- `k = 6`: wahi walk, `v = 2` par `run = 3`, phir `v = 9` par `run = 6`, aur `6 >= 6`. Jawab `9`. 6th parcel aakhri `9` hai, jo `k = n` hai.

Output `2 9 9` hai, line ke jaisa. Dekho ye example kya jaanchta hai: do wazan ke beech ki seema (`k = 3` aur `k = 4` padosi hain par alag jawab dete hain), aur `k = n`. Dono theek wahi jagahen hain jahan galat stop rule fail hota hai.

#### Ye hamesha sahi kyun hai? Ek proof sketch

Kuch examples proof nahi hote. Chalo ise **har** input ke liye siddh karte hain.

Maano `P(v)` un parcels ki ginti hai jinka wazan `v` ya usse kam hai. Box `v` jodne ke baad hamara variable `run`, `P(v)` ke barabar hota hai. Ye shuru me sach hai (`run = 0` kisi bhi box se pehle), aur har step `cnt[v]` jodta hai, yaani theek wazan `v` wale parcels ki ginti. To `run` hamesha paar kiye parcels ki ginti hai.

Ab sorted line ke baare me socho. Uski pehli `P(0)` jagahon par `0` hai, aur aage `P(1)` tak `1` hai, aur aise hi. To theek wazan `v` wali jagahen `P(v - 1) + 1` se `P(v)` tak ke numbers hain. Ye theek `cnt[v]` jagahen hain, aur agar `cnt[v] = 0` ho, to koi jagah hai hi nahi.

To jagah `k` par wazan `v` tabhi hai jab `P(v - 1) < k <= P(v)`. Hamari walk **pehle** `v` par rukti hai jahan `P(v) >= k`. Us `v` ke liye, pichhle box par `P(v - 1) < k` hai, kyunki warna hum pehle ruk jaate. To `P(v - 1) < k <= P(v)`, aur jagah `k` par `v` hai. Yahi proof hai.

Ek aur jaanch: kya walk hamesha rukti hai? `P` kabhi neeche nahi jaata, aur `P(top) = n`. Kyunki `k <= n`, koi na koi box `k` tak pahunchta hai. Walk rukti hai, aur box `top` ke aage kabhi nahi jaati.

Khaali box ke liye `P(v) = P(v - 1)`. Wo kabhi wo **pehla** box nahi ho sakta jahan total `k` tak pahunche, kyunki total badla hi nahi. Isiliye khaali boxes skip karna surakshit hai.

> **Note:** Proof sketch ka ek pattern hai jo tum dobara use kar sakte ho: wo quantity ka naam do jo tumhara loop rakhta hai (`run` hai `P(v)`), batao ki jawab ka matlab us quantity ke hisaab se kya hai (`P(v - 1) < k <= P(v)`), aur dikhao ki loop sahi jagah rukta hai. Jo loops ginte ya jodte hain, unke liye ye lagbhag hamesha kaam karta hai.

#### Galat raaste

Ab galat raasta dekhte hain, kyunki har ek aisi galti hai jo learners sach me karte hain. Humne har galat idea ko sample par asli program ki tarah chalaya, to neeche ke outputs andaaze nahi hain. Sahi output `1 4 0` hai.

**Galat raasta 1: parcels nahi, boxes ginna.** Ek jaldi wala version har bhare box par `run += 1` likhta hai, ye sochkar ki "ek aur wazan paar hua". Hamare example me `k = 3` ke liye ye box `0` paar karta hai (run `1`), box `1` (run `2`), box `4` (run `3`), aur jawab `4` deta hai. `k = 6` ke liye sirf 4 bhare boxes hain, to ye kabhi `6` tak nahi pahunchta aur apna "nahi mila" marker, `-1`, print karta hai. `k = 1` ke liye jawab `0` deta hai. Asli output:

```text
4
-1
0
```

**Par ye galat jawab hai!** Isne 3rd **alag** wazan dhoondha. Wazan `1` ke do parcels ek gine gaye. `0 0 5` par `k = 1 2 3` ke liye ye `0 5 -1` print karta hai, jabki sahi output `0 0 5` hai. **Seekh: ek box me `cnt[v]` parcels hote hain, to total `cnt[v]` se badhta hai, `1` se nahi.**

**Galat raasta 2: `>=` ki jagah `>`.** Agar hum `run > k` par rukte hain, to `k = 3` ke liye box `1` par total `3` kaafi nahi maana jaata, aur hum box `4` tak chalte hain jahan `run = 6`. Hum `4` batate hain, jo jagah `4` ka wazan hai. Jagah `3` wazan `1` ka **aakhri** parcel thi, aur `run == k` ka matlab theek yahi hai: `k`-th parcel is box ka aakhri hai. Sample par asli output:

```text
4
9
1
```

`k = 6` ke liye box `4` par total `6`, `> 6` nahi hai, to hum box `9` tak jaate hain aur `9` print karte hain. `k = 1` ke liye box `0` par total `1`, `> 1` nahi hai, to hum aage jaate hain aur `1` print karte hain. Teeno jawab jagah `k + 1` ka wazan hain. Aur bura ye ki `k = n` ke liye total kabhi `n` se aage nahi jaata, to walk bina jawab ke khatam ho jaati hai. `4 3 2 1 0` par `k = 1 2 3 4 5` ke liye ye version `0 1 2 3 4` ki jagah `1 2 3 4 -1` print karta hai. **Seekh: "humne kam se kam `k` parcels paar kiye" ka matlab `run >= k` hai.**

**Galat raasta 3: saare sawaalon ke liye ek total.** Agar `run` ek baar, sawaalon ke loop se pehle, banaya jaaye, to doosra sawaal pehle ke total se shuru hota hai. Sample par pehla sawaal `k = 3` sahi `1` deta hai aur `run = 3` chhod jaata hai. Doosra sawaal `k = 6` `run = 3` se shuru hota hai, box `0` par `1` jodkar `4` karta hai, box `1` par `2` jodkar `6` karta hai, to wazan `1` par ruk jaata hai, `4` par nahi. Asli output:

```text
1
1
0
```

`10 20 30` par sawaal `3 3` ke liye, doosra jawab `30` ki jagah `0` aata hai. **Seekh: jo kuch ek sawaal ka hai wo sawaalon ke loop ke andar banta hai.**

**Galat raasta 4: ek box kam.** Agar hum `top + 1` ki jagah `top` boxes banate hain, to sabse bhaari parcel box `top` me likhta hai, jo hai hi nahi. Python me sample ke pehle hi run par ye `IndexError: list index out of range` hai. C++ me ye undefined behaviour hai: program aaj sahi jawab print kar sakta hai aur kal crash. **Seekh: values `0` se `top` tak `top + 1` values hain.**

**Galat raasta 5: sawaal ko index banana.** Sort ke baad ek lubhaavna shortcut `s[k - 1]` ki jagah `s[k]` hai. Sample par ye `4 9 1` print karta hai. Ye galat raasta 2 jaisa **hi** galat output hai, par ek alag bug se. **Seekh: jab output galat ho, to sirf output dekhkar kaaran mat anumaan lagao. Chhote input par code trace karo aur variables dekho.**

> **Note:** Dekho galat raasta 2 aur 5 me kya hua. Do alag bugs ne ek jaisa galat output diya. Isiliye "sample par match ho gaya" ek kamzor saboot hai, aur isiliye hamare test set me aise sawaal hain jo theek kisi wazan ki **aakhri** copy, agle wazan ki pehli copy, aur `k = 1` aur `k = n` par girte hain.

#### Recap

Chalo recap karte hain ki humne kya paaya:

1. Wazan ek baar gino: `top + 1` size ka `cnt`.
2. Har sawaal ke liye `run = 0` karo aur `v` ko `0` se `top` tak chalao.
3. `run` me `cnt[v]` jodo, aur pehle `v` par ruko jahan `run >= k`.

Equation ke roop me: jawab sabse chhota `v` hai jahan `cnt[0] + cnt[1] + ... + cnt[v] >= k`.

Pseudocode me:

```text
top = largest weight
cnt = top + 1 boxes of 0
for x in a: cnt[x] += 1
for k in ks:
    run = 0
    for v = 0 .. top:
        run += cnt[v]
        if run >= k: answer v, stop this walk
```

#### Ye kitna tez hai?

Ginti `O(n)` hai. Har walk zyada se zyada `top + 1` hai, lagbhag `10^6` steps, aur zyada se zyada `50` walks hain, to lagbhag `5 * 10^7` simple steps. C++, Java, C aur JavaScript me ye time limit ke bilkul andar hai. Kul samay `O(n + q * top)` hai.

Sorting se tulna imaandaari se karo. Sorting `O(n log n)` hai, `n = 10^5` ke liye lagbhag `1.7 * 10^6` steps, jo `5 * 10^7` se kam hai. To **in** limits ke liye dono tareeke pass hote hain, aur sorting dheema nahi hai. Phir bhi count array seekhna 3 wajah se kaam ka hai. Use sort ki zaroorat hi nahi, to jab `top` chhota ho ye `O(n)` hai. Ye **counts par prefix sums** ka aadhaar hai, jise hum neeche bahut zyada sawaalon ke jawab dene me use karenge. Aur wahi boxes doosre sawaalon ke jawab bhi de dete hain (kitne alag wazan hain, kaunsa wazan sabse aam hai) bina kisi naye idea ke.

Lesson se ek aur tareeka hai: har `v` ko `cnt[v]` baar likho to sorted line `O(n + top)` me mil jaati hai. Ye counting sort hai. Phir har sawaal `s[k - 1]` hai, `O(1)`, aur kul `O(n + top + q)`, jo walk ke `O(n + q * top)` se kam hai. Phir bhi hum walk seekhte hain, kyunki use `n` values ka koi aur array nahi chahiye (ye stream par chalta hai, follow-ups dekho), aur uska running total aur stop rule prefix sums ka aur, jab wazan badlein, `k`-th value dhoondhne ka (Fenwick tree) aadhaar hain.

> **Note:** Python me `5 * 10^7` loop steps dheeme hain. Khaali boxes kabhi `run` nahi badalte, isliye Python code pehle bhare boxes ki ek chhoti list ek baar banata hai, aur har sawaal sirf wahi list chalta hai. Idea wahi hai; hum bas wo boxes skip karte hain jo `0` jodte hain. C++ aur Java ka `continue` sirf jodna skip karta hai: unka loop ab bhi har box dekhta hai, jo wahan kaafi tez hai. Python me bhare boxes ki list me zyada se zyada `n` entries hoti hain, to Python ka walk zyada se zyada `min(n, top + 1)` steps ka hai.

#### Input padhna: C++ aur Java

Input me 3 lines hain: `n` aur `q`, phir `n` wazan, phir `q` sawaal. Padhne wala code starters me pehle se likha hai, par ek achha learner use khud likh sakta hai. Ye poore programs hain jo teeno lines padhte hain aur unke sizes wapas print karte hain. Inhe is shape ki kisi bhi problem ke liye template ki tarah use karo.

C++ me, `cin` aur C input ke beech ka link band karo, aur `cin` ko `cout` se alag karo. Isse `10^5` numbers padhna tez ho jaata hai:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ks(q);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) cin >> ks[j];
    cout << a.size() << ' ' << ks.size() << '\n';
    return 0;
}
```

Java me, bade input ke liye `Scanner` mat use karo; wo dheema hai. `BufferedReader` ke saath `StringTokenizer` use karo. Class ka naam `Main` hai:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        int[] a = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int[] ks = new int[q];
        st = new StringTokenizer(br.readLine());
        for (int j = 0; j < q; j++) ks[j] = Integer.parseInt(st.nextToken());
        System.out.println(a.length + " " + ks.length);
    }
}
```

Yahan do aadatein kaam aati hain. Pehli, saare jawab ek `StringBuilder` (Java) ya har line par ek `'\n'` (C++) se print karo, `endl` kabhi nahi, kyunki 50 lines ko baar-baar flush karna chhota kharch hai, par `10^5` lines flush karna nahi. Doosri, theek utne numbers padho jitne pehli line vaada karti hai. Upar ka Java reader har list ke liye ek line leta hai, to use lines theek waise chahiye jaisa format kehta hai. C++ reader line breaks ko poori tarah nazarandaaz karta hai, to wo zyada maaf karne wala hai.

> **Note:** Tez input koi experts ki chaal nahi hai. Ye ek aadat hai. Jab input me `10^5` numbers hon, to ek dheema reader tumhare poore algorithm se zyada samay le sakta hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya count array ka size sabse bade wazan **+ 1** hai? Haan, to sabse bhaari parcel ke liye box hai.
- Kya hum `1` nahi, `cnt[v]` jodte hain? Haan, har parcel ginta hai.
- Kya stop test `run >= k` hai? Haan, to kisi wazan ki aakhri copy mil jaati hai.
- Kya har sawaal ki shuruaat me `run` `0` set hota hai? Haan, `ks` ke loop ke andar.
- Kya `run` overflow ho sakta hai? Nahi. Ye zyada se zyada `n = 10^5` hai, `int` ki limit se bahut neeche.
- Kya har sawaal ka jawab milta hai? Haan, kyunki `k <= n` aur walk har box tak pahunchti hai.
- Kya jawab sawaalon ke kram me print hote hain? Haan, har jawab hum loop me push karte hain.
- Kya wazan `0` sambhala gaya hai? Haan, box `0` hai, aur walk wahin se shuru hoti hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par walks dekhte hain: har sawaal ke liye running total box-by-box chadhta hai jab tak `k` tak na pahunch jaaye.

[[visual:kth-walk-dry-run]]

### Time complexity kya hai?

`top` dhoondhna aur ginna `O(n)` leta hai. Har sawaal zyada se zyada `top + 1` boxes chalta hai, to `q` sawaal `O(q * top)` lete hain. Kul milakar time complexity `O(n + q * top)` hai, zyada se zyada lagbhag `5 * 10^7` steps.

### Space complexity kya hai?

Count array ke liye `O(top)` extra, `top = 1000000` par lagbhag 4 MB `int`.

### Dilchasp observations

- Count array **hi** sorted line hai, chhote roop me likhi hui: "ek `0`, do `1`, teen `4`". Walk kabhi sort nahi karta aur line nahi banata; line chahiye to har `v` ko `cnt[v]` baar likho (counting sort).
- Ek baar hone wala kaam (ginti) har sawaal ke saath baanta jaata hai. Ye batwara, "ek baar taiyaar karo, kai baar jawab do", baar-baar wapas aata hai.
- Box `v` par running total ka matlab hai "kitne parcels ka wazan `v` ya usse kam hai". Jagah `k` ka jawab wo pehla `v` hai jahan ye total `k` tak pahunchta hai.
- Wahi walk sabse halka parcel (`k = 1`), sabse bhaari (`k = n`), aur beech wala (`k = (n + 1) / 2`, median) dhoondhta hai. Sample me `n = 7`, to median jagah `4` hai, aur line `0 1 1 4 4 4 9` se `4` milta hai.
- Stop rule `run >= k` wo ek jagah hai jahan repeats maayne rakhte hain. Upar ka har galat raasta repeats ya walk ki shuruaat ke baare me ek galti hai.

### Do variants, solve kiye hue

Variants ek problem ke baad ki sabse achhi practice hain. Yahan hum 2 solve karte hain, aur har jawab line se milate hain.

**Variant 1: `k`-th sabse bhaari.** Ab Mrs. Desai `k`-th **sabse bhaari** parcel poochhti hain. Wazan `3 8 3 3 8 5 5 3` lo, sawaal `1 3 5 8` ke saath. Sabse halke se sabse bhaari tak line `3 3 3 3 5 5 8 8` hai. Bhaari chhor se padho: chhor se jagah `1` par `8` hai, chhor se jagah `3` par `5`, chhor se jagah `5` par `3`, aur chhor se jagah `8` par `3`. Expected output `8 5 3 3` hai.

Ise 2 tareeke se kar sakte hain. Pehla tareeka: `n` parcels me `k`-th sabse bhaari wahi hai jo `(n - k + 1)`-th sabse halka. Yahan `n = 8`, to sawaal `1 3 5 8` ban jaate hain `8 6 4 1`. Hamara original program wazan `3 8 3 3 8 5 5 3` aur sawaal `8 6 4 1` par `8 5 3 3` print karta hai, jo expected output hai. Doosra tareeka: boxes ko `top` se `0` tak chalo. Yahan counts `cnt[3] = 4`, `cnt[5] = 2` aur `cnt[8] = 2` hain. `k = 3` ke liye hum `v = 8` par `run = 2` se shuru karte hain, jo `3` se kam hai, phir `v = 5` par `run = 4`, aur `4 >= 3`, to jawab `5` hai. Wahi stop rule chalta hai. Sirf disha badli hai.

**Variant 2: kitne parcels ka wazan zyada se zyada `w` hai?** Ab har sawaal ek wazan `w` hai, aur jawab ye hai ki kitne parcels ka wazan `w` ya usse kam hai. Ye khud running total hai. Sample `4 1 4 0 9 4 1` par `w = 0` se `9` tak totals `1 3 3 3 6 6 6 6 6 7` hain. To `w = 0` par `1`, `w = 1` par `3`, `w = 3` par `3`, `w = 4` par `6`, `w = 8` par `6` aur `w = 9` par `7` aata hai. Agar hum ye totals ek baar `pre` naam ke array me rakh lein, to har sawaal ek array read hai: `pre[w]`, `O(1)` me.

Ye variant hamari problem ka **ulta** hai. Hamari poochhti hai "jagah `k` par kaunsa wazan hai". Ye poochhta hai "wazan `w` kahan tak jagahen bharta hai". Dono ko ek hi table ke roop me, 2 dishaon me padha hua dekhna, asli seekh hai.

### Aam galtiyan

Neeche ki har galti ek asli galat program hai jo learners likhte hain. Verdict wahi hai jo judge hidden tests par dikhata hai.

- Har bhare box par `cnt[v]` ki jagah `1` jodna, jo `k`-th **alag** wazan dhoondhta hai. Verdict: **Wrong Answer** pehle hi sample par, kyunki `k = 6` `-1` print karta hai.
- `run > k` par rukna, jo jagah `k + 1` deta hai jab jagah `k` kisi wazan ki aakhri copy ho, aur `k = n` ke liye koi jawab hi nahi deta. Verdict: **Wrong Answer** pehle sample par (`4 9 1`).
- Saare sawaalon ke liye `run` ek baar banana, to baad ke jawab bahut chhote aate hain. Verdict: **Wrong Answer**, aur ye tab chhup jaata hai jab sirf 1 sawaal ho. Ye tab dikhta hai jab sawaal 2 ya zyada hon.
- `top + 1` ki jagah `top` boxes banana, to sabse bhaari parcel array ke bahar likhta hai. Verdict: Python aur Java me **Runtime Error**, aur C++ me undefined (shayad pass, shayad crash).
- Har sawaal ke liye count array saaf karna ya dobara banana. Ye sahi hai, par samay barbaad karta hai: wazan kabhi nahi badalte. Verdict: chhote tests par **Accepted**, par `n = 10^5` aur `q = 50` par **Time Limit Exceeded** ka khatra.
- Sabse halka parcel `k` baar nikaalna, yaani brute force. Verdict: bade tests par **Time Limit Exceeded**, sirf ek sawaal ke liye lagbhag `5 * 10^9` baar dekhna.
- Sort ke baad `s[k - 1]` ki jagah `s[k]` use karna. Verdict: **Wrong Answer**, `>` wali galti jaisa hi output.
- Python me khaali boxes skip kiye bina saare `10^6` boxes chalna. Verdict: **Time Limit Exceeded**, kyunki dheeme interpreted code me `50` walks of `10^6` steps, yaani `5 * 10^7` steps.

### Hamare tests kaunse edge cases jaanchte hain

Ek parcel; wazan `0` aur `1000000`; saare parcels ek hi wazan ke; saare wazan alag aur `k = n`; aisi jagahen jo kisi wazan ki aakhri copy aur agle ki pehli copy hain; ek hi sawaal kai baar; aur `100000` parcels aur `50` sawaalon wale lambe inputs.

### Related problems

- `values-seen-k-times`: wahi count array, har box par alag test.
- `how-many-unique`: boxes chalo aur bhare boxes gino; ye galat raasta 1 wali "alag wazan" ki ginti hai, jaan-boojh kar use ki hui.
- `most-common-mark`: boxes chalo aur sabse bada rakho.

Inhe isi kram me solve karo. Pehla sirf ye badalta hai ki har box ke saath kya karna hai. Doosra boxes ginta hai. Teesra boxes par ek maximum rakhta hai. Saath me ye dikhate hain ki ek count array bahut alag-alag sawaalon ke jawab de sakta hai.

### Interview follow-ups

- **"`10^5` sawaal hain."** Har sawaal par `10^6` boxes chalna ab bahut dheema hai: `10^5 * 10^6 = 10^11` steps. Counts se sorted line ek baar banao: har `v` ko `cnt[v]` baar likho, `O(n + top)` me. Phir jagah `k` hai `s[k - 1]`, `O(1)`, aur kul `O(n + top + q)`. Memory bachani ho (line me `n` values hain) to running totals ek baar, ek walk me, banao aur ek doosre array `pre` me rakho. Sample ke liye wo `1 3 3 3 6 6 6 6 6 7` hai. Jagah `k` ka jawab wo **pehla** index hai jahan `pre` kam se kam `k` ho, aur kyunki `pre` kabhi neeche nahi jaata, hum use binary search se `O(log top)` me dhoondh sakte hain. Kul `O(n + top + q log top)` ho jaata hai. Tez khoj, binary search, tum stage S3 me seekhoge. Saath le jaane wala idea: counts par running total ek sorted list hai, aur sorted list ko tez khoja ja sakta hai.
- **"Wazan `10^9` tak jaate hain."** Har wazan ka ek box namumkin hai. Wazan ek baar sort karo, aur jagah `k` seedhe `s[k - 1]` hai. Agar sirf 1 sawaal ho, to ek selection method jo `k`-th ko average me `O(n)` me dhoondhta hai, poore sort se tez hai.
- **"Wazan ek stream me aate hain aur tum unhe store nahi kar sakte."** Agar values chhoti hain, to count array ab bhi chalta hai, kyunki wo `top + 1` numbers store karta hai, `n` nahi. Sorting par ye ek asli fayda hai. Agar values badi hain aur `k` pehle se pata hai, to ab tak dekhe gaye `k` sabse chhote values ka ek max-heap rakho (`O(k)` memory). Bina kisi storage ke kisi bhi `k` ke liye sirf approximate jawab mumkin hai (quantile sketch).
- **"`k`-th sabse bhaari do."** Boxes ko `top` se `0` tak neeche chalo, ya jagah `n - k + 1` poochho. Humne ye upar solve kiya.
- **"Sawaalon ke beech wazan badalte hain."** Har badlaav 1 parcel ko ek box se doosre me le jaata hai, yaani 2 array writes. Simple walk ab bhi har badlaav ke baad sahi jawab deti hai. Bahut saare badlaavon aur bahut saare sawaalon ke liye, ek structure jo update karte hue prefix sums rakhta hai (Fenwick tree) agla kadam hai. Uska naam lo, aur kaho ki tumhe pata hai ye baad ka topic hai.
- **"Hash map kyun nahi?"** Hash map sirf bhare boxes store karta, jo tab achha hai jab `top` bahut bada ho aur values kam. Par hash map par walk sorted kram me nahi hoti, to pehle keys sort karne padte. `top = 10^6` ke liye seedha array zyada simple aur tez hai.

### Revision card

- **Idea:** har wazan ke liye ek box, ek baar gino, running total ke saath boxes chalo.
- **Stop rule:** pehla `v` jahan `run >= k`.
- **Cost:** `O(n + q * top)` time, `O(top)` space.
- **Teen jaal:** `cnt[v]` ki jagah `1` jodna, `>=` ki jagah `>`, aur har sawaal ke liye `run` ko wapas `0` na karna.

**Reflection naye idea ko purane se jodta hai: count array chhote roop me ek sorted list hai, aur uspar running total "`k`-th wala" ko "wo pehla box jahan total `k` tak pahunche" me badal deta hai.**
