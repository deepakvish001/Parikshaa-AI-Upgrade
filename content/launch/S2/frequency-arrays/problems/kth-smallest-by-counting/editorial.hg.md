## Samasya

**Hume `n` parcel wazan milte hain, har ek `0` se `1000000` tak, aur zyada se zyada `50` sawaal `k`. Har sawaal ke liye `k`-th sabse halke parcel ka wazan lautana hai, barabar wazan wale parcels ko ek-ek karke ginte hue, function `kthSmallestValues(a, ks)` ke andar.**

```text
Input                Output
7 3                  1
4 1 4 0 9 4 1        4
3 6 1                0
```

Sabse halke se sabse bhaari tak ki line me parcels `0 1 1 4 4 4 9` hain. Jagah `3` par `1` hai, jagah `6` par `4` hai, aur jagah `1` par `0` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do chhote jawab, "kya repeats gine jaate hain?" aur "wazan kitna bada ho sakta hai?", poora tareeka tay kar dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **wazan** milte hain. Unme se kai barabar ho sakte hain.
- Ek sawaal `k` ek **line me jagah** poochhta hai. Har parcel ko sabse halke se sabse bhaari tak line me rakho, phir jagah `k` padho. Jagah `1` se shuru hoti hai, `0` se nahi.
- Barabar wazan wale parcels **ek-ek karke** gine jaate hain. `0 0 5` me jagah `1` aur `2` dono par `0` hai. Ye zaroori hai: hum `k`-th **alag** wazan nahi poochh rahe.
- **Unhi** wazan par `50` tak sawaal hain. Sawaalon ke beech wazan kabhi nahi badalte.
- Jawab **sawaalon ke kram** me print hote hain, har line me ek.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    // prepare something from a, once
    // for every k in ks, find the weight at place k
    return answers;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (wazan aur sawaal), bahar kya aata hai (har sawaal ka ek wazan), aur ki kaam do hisson me bantta hai: **kuch ek baar hota hai**, aur **kuch har sawaal ke liye**.

### Wazan wale array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 parcel hai.
- Kitna lamba ho sakta hai? **10^5 parcels tak.**
- Kya sorted hai? **Nahi**. Wazan usi kram me aate hain jis kram me parcels aaye.
- Kya wazan dohra sakte hain? **Haan**, aksar. Samasya ka dil yahi hai.

### Har wazan ke baare me sawaal

- Kya wazan negative ho sakta hai? **Nahi**.
- Kya ye `0` ho sakta hai? **Haan**. Khaali lifafe ka wazan `0` hai, to box `0` ek asli box hai.
- Sabse bada wazan kya hai? **1000000.** Itna chhota ki har wazan ka ek box ban sake.

> **Note:** Ye sawaal chhote hain, par har jawab tareeka badal sakta hai. Agar wazan `10^9` tak jaate, to har wazan ka ek box namumkin hota, aur hume alag auzaar chahiye hota.

### Sawaalon ke baare me sawaal

- Kitne? **Zyada se zyada 50.**
- Kya `k` `1` ho sakta hai? **Haan**: sabse halka parcel.
- Kya `k` `n` ho sakta hai? **Haan**: sabse bhaari parcel.
- Kya `k` `n` se bada, ya `0`, ho sakta hai? **Nahi**. To har sawaal ka jawab hai.
- Kya ek hi `k` do baar poochha ja sakta hai? **Haan**. Har sawaal ka jawab alag se dena hai.

### Output ke baare me sawaal

- Har sawaal ka ek wazan, apni line me, usi kram me jis kram me sawaal diye gaye.
- Har jawab input ka hi koi wazan hai. Hum kabhi naya number nahi banate.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ke liye hum parcels ki line sabse halke se sabse bhaari tak likhte hain, taaki jawab aankh se padh sakein.

```text
weights 0 0 5,  k = 1 2 3
line:   0 0 5   ->  0 0 5
```

**Kyun ye example?** Ye repeat wala sabse chhota example hai. Jagah `1` aur `2` dono par `0` hai. Agar hamara tareeka har wazan ko ek hi baar ginta hai, to wo yahin toot jaata hai.

```text
weights 4 1 4 0 9 4 1,  k = 3 6 1
line:   0 1 1 4 4 4 9   ->  1 4 0
```

**Kyun ye example?** Ye random jaisa dikhta hai, isme aise wazan hain jo ek baar, do baar aur teen baar aate hain, aur wazan `0` bhi hai. Jagah `3` **aakhri** `1` hai, aur jagah `6` **aakhri** `4` hai. Inhi "aakhri copy" wali jagahon par off-by-one galti dikhti hai.

```text
weights 7 7 7 7 7,  k = 1 5
line:   7 7 7 7 7   ->  7 7
```

**Kyun ye example?** Har parcel ka wazan ek jaisa hai, to har jagah `7` hai. Jo tareeka alag wazan ginta hai, use sirf ek wazan milta hai aur `k = 5` ka koi jawab nahi milta.

```text
weights 10 20 30,  k = 3 3
line:   10 20 30   ->  30 30
```

**Kyun ye example?** Ek hi sawaal do baar. Doosra jawab pehle par tika nahi hona chahiye.

Haath se chalane ke liye hum doosra example, `4 1 4 0 9 4 1` aur sawaal `3 6 1`, lenge. Isme har tarah ka repeat hai, wazan `0` hai, aur teen sawaal hain jinke jawab alag hain. Ye itna chhota hai ki dimaag me rakh sakein.

Kuch observations:

- Jawab input ka ek wazan hai, aur input ka kram maayne nahi rakhta. Sirf ye ki **har wazan ke kitne parcels hain**.
- Jagah `k` tab aati hai jab hum `k` parcels paar kar lete hain. Agar hum wazan ko halke se bhaari ki taraf chalein aur paar kiye parcels ka **running total** rakhein, to jawab wo pehla wazan hai jahan total `k` tak pahunchta hai.
- Saare sawaal unhi wazan par hain. To wazan se jo kuch taiyaar karein, wo **ek baar bana kar** saare `50` sawaalon me use ho sakta hai.

### Brute force

Chalo index 0 se sabse seedhe idea ke saath shuru karte hain, jo hum haath se karte: jagah `k` dhoondhne ke liye sabse halka parcel nikaalo, phir agla sabse halka, aur aise hi, `k` baar. Jo aakhri nikala, wahi jawab hai.

`4 1 4 0 9 4 1` par `k = 3` ke saath:

- Nikaalo 1: sabse halka `0` hai. Bache: `4 1 4 9 4 1`.
- Nikaalo 2: sabse halka `1` hai. Bache: `4 4 9 4 1`.
- Nikaalo 3: sabse halka `1` hai. Bache: `4 4 9 4`. Humne `3` parcels nikaale, aur aakhri `1` tha. Jawab `1`.

Code me:

```python
def kth_by_taking_out(a, k):
    left = list(a)
    for _ in range(k):
        light = min(left)
        left.remove(light)
    return light
```

Ye sahi hai, aur repeats ko bina soche sambhaal leta hai, kyunki har copy ek alag parcel hai. Par har `min` aur har `remove` poori list chalta hai. Ek sawaal me `k` kadam lag sakte hain, har ek me `n` ka kaam, lagbhag `n * k`. `n = 10^5` aur `k = 10^5` ke saath ye `10^10` kadam hai, **ek** sawaal ke liye. Bahut dheema.

Isse behtar kya ho sakta hai? Chalo samay ke dabbon ke baare me sochte hain:

- `O(n log n)` ka matlab aksar sorting hota hai. Sorting parcels ki line seedhe bana deti, par sorting stage S3 me aati hai, aur yahan waise bhi ek behtar fit hai.
- `O(n + top)` ka matlab hai ginne ke liye ek pass aur sambhav values par ek walk. Yahi to **count array** deta hai, aur wazan uske liye kaafi chhote hain.

> **Note:** Jaldi tay mat karo kaunsa idea chalega. Har wo idea likho jo limits me fit ho, phir har ek ko apne example par aazmao.

### Optimal

Brute force baar-baar "bacha hua sabse halka parcel" dhoondhta hai. **Count array** iska jawab ek saath, har wazan ke liye, de deta hai. `top + 1` boxes banao, jahan `top` sabse bada wazan hai, aur har parcel ke liye `cnt[x] += 1` karo. Ab box `v` batata hai ki kitne parcels ka wazan theek `v` hai.

Hamare example ke liye `top = 9`, to 10 boxes banate hain. Ginti ke baad:

```text
v:    0 1 2 3 4 5 6 7 8 9
cnt:  1 2 0 0 3 0 0 0 0 1
```

Boxes ko baayen se daayen padho, aur tum parcels ki line padh rahe ho: ek `0`, do `1`, teen `4`, ek `9`. **Count array ko chhote se bade chalna sorted line ko box-box chalna hai, use banaye bina.**

Ab jagah `k`. Boxes ko `0` se chalo aur `run` rakho, yaani kitne parcels paar kiye. Box `v` par hum wazan `v` ke saare `cnt[v]` parcels paar karte hain, to `run += cnt[v]`. Jis pal `run >= k` ho, jagah `k` isi box ke andar hai, aur jawab `v` hai.

Chalo haath se chalate hain, box `0` se, `k = 3` ke liye:

- `v = 0`: `run = 0 + 1 = 1`. `1 >= 3`? Nahi.
- `v = 1`: `run = 1 + 2 = 3`. `3 >= 3`? Haan. Jawab `1`.

`k = 6` ke liye, phir se `run = 0` se:

- `v = 0`: `run = 1`. Nahi.
- `v = 1`: `run = 3`. Nahi.
- `v = 2`, `v = 3`: `cnt = 0`, `run` `3` hi rehta hai. Nahi.
- `v = 4`: `run = 3 + 3 = 6`. `6 >= 6`? Haan. Jawab `4`.

`k = 1` ke liye:

- `v = 0`: `run = 1`. `1 >= 1`? Haan. Jawab `0`.

Jawab `1 4 0` hain. Ye us line `0 1 1 4 4 4 9` se milte hain jo humne haath se likhi thi.

Ye hamesha sahi kyun hai, sirf hamare example par nahi? Box `v` ko line ki `cnt[v]` jagahon ka ek block socho. Box `0` jagah `1` se `cnt[0]` tak bharta hai. Box `1` agli `cnt[1]` jagahen bharta hai, aur aise hi. Box `v` ke baad, `run` ab tak bhari gayi aakhri jagah hai. To jab `run` pehli baar `k` tak pahunchta hai, jagah `k` isi box ne bhari thi, aur is box ke har parcel ka wazan `v` hai. Khaali box koi jagah nahi bharta, isliye wo `run` kabhi nahi badalta aur kabhi jawab nahi ho sakta. Aur kyunki `k <= n` hai aur saare boxes milkar saari `n` jagahen bharte hain, walk boxes khatam hone se pehle hamesha ruk jaata hai.

Ab galat raaste dekhte hain, kyunki har ek aisi galti hai jo learners sach me karte hain.

**Galat raasta 1: parcels ki jagah boxes ginna.** Jaldi wala version har bhare box ke liye `run += 1` likhta hai, ye soch kar ki "ek aur wazan paar hua". Hamare example par `k = 3` ke liye ye box `0` (run `1`), box `1` (run `2`), box `4` (run `3`) paar karta hai, aur jawab `4` deta hai. **Lekin ye galat jawab hai!** Isne 3rd **alag** wazan dhoondha. `1` gram ke do parcels ek gine gaye. **Seekh: ek box me `cnt[v]` parcels hain, to total `cnt[v]` se badhta hai, `1` se nahi.**

**Galat raasta 2: `>=` ki jagah `>`.** Agar hum `run > k` par rukein, to `k = 3` ke liye box `1` par total `3` kaafi nahi hai, aur hum box `4` tak chalte jaate hain, jahan `run = 6` hai. Hum `4` jawab dete hain, jo jagah `4` ka wazan hai. Jagah `3` wazan `1` ka **aakhri** parcel tha, aur `run == k` ka matlab theek yahi hai: `k`-th parcel is box ka aakhri hai. Isse bhi bura, `k = n` ke liye total kabhi `n` se aage nahi jaata, to walk bina jawab ke khatam hota hai. **Seekh: "humne kam se kam `k` parcels paar kiye" yaani `run >= k`.**

**Galat raasta 3: saare sawaalon ka ek hi total.** Agar `run` ek baar, sawaalon ke loop se pehle, banta hai, to doosra sawaal pehle ke total ke saath shuru hota hai. Sawaal `3 3` ke liye doosra walk `run = 3` se shuru hota hai aur pehle hi bhare box par ruk jaata hai. **Seekh: jo kuch ek sawaal ka hai, wo sawaalon ke loop ke andar banta hai.**

Chalo jo mila uska recap karte hain:

1. Wazan ek baar gino: `top + 1` size ka `cnt`.
2. Har sawaal ke liye `run = 0` rakho aur `v` ko `0` se `top` tak chalo.
3. `cnt[v]` ko `run` me jodo, aur us pehle `v` par ruko jahan `run >= k`.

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

Kya ye kaafi tez hai? Ginti `O(n)` hai. Har walk zyada se zyada `top + 1`, lagbhag `10^6` kadam hai, aur zyada se zyada `50` walks hain, to lagbhag `5 * 10^7` saadhe kadam. C++, Java, C aur JavaScript me ye time limit ke andar aaraam se hai.

> **Note:** Python me `5 * 10^7` loop kadam dheeme hain. Khaali boxes `run` kabhi nahi badalte, isliye Python code pehle bhare boxes ki ek chhoti list ek baar banata hai, aur har sawaal sirf wo list chalta hai. Idea wahi hai; hum bas wo boxes chhod dete hain jo `0` jodte hain. C++ aur Java code wahi chhootna `continue` se karte hain.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya count array ka size sabse bada wazan **+ 1** hai? Haan, taaki sabse bhaari parcel ka bhi box ho.
- Kya hum `cnt[v]` jodte hain, `1` nahi? Haan, har parcel ginta hai.
- Kya rukne ka test `run >= k` hai? Haan, taaki kisi wazan ki aakhri copy mil jaaye.
- Kya har sawaal ki shuruaat me `run` `0` hota hai? Haan, `ks` ke loop ke andar.
- Kya `run` overflow ho sakta hai? Nahi. Ye zyada se zyada `n = 10^5` hai, `int` ki limit se bahut neeche.
- Kya har sawaal ka jawab milta hai? Haan, kyunki `k <= n` hai aur walk har box tak pahunchta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par walks dekhein: har sawaal ke liye running total box-box chadhta hai jab tak `k` tak na pahunche.

[[visual:kth-walk-dry-run]]

### Time complexity kya hai?

`top` dhoondhna aur ginna `O(n)` leta hai. Har sawaal zyada se zyada `top + 1` boxes chalta hai, to `q` sawaal `O(q * top)` lete hain. Kul milakar Time complexity `O(n + q * top)` hai, zyada se zyada lagbhag `5 * 10^7` kadam.

### Space complexity kya hai?

Count array ke liye `O(top)` extra, `top = 1000000` par lagbhag 4 MB `int`.

### Dilchasp observations

- Count array **hi** sorted line hai, chhote roop me likhi hui: "ek `0`, do `1`, teen `4`". Hum kabhi sort nahi karte, aur kabhi line nahi banate.
- Ek baar hone wala kaam (ginti) har sawaal ke saath baanta jaata hai. Ye batwara, "ek baar taiyaar karo, kai baar jawab do", baar-baar wapas aata hai.
- Box `v` par running total ka matlab hai "kitne parcels ka wazan `v` ya usse kam hai". Jagah `k` ka jawab wo pehla `v` hai jahan ye total `k` tak pahunchta hai.
- Wahi walk sabse halka parcel (`k = 1`), sabse bhaari (`k = n`), aur beech wala (`k = (n + 1) / 2`, median) dhoondhta hai.

### Aam galtiyan

- Har bhare box par `cnt[v]` ki jagah `1` jodna, jo `k`-th **alag** wazan dhoondhta hai.
- `run > k` par rukna, jo jagah `k + 1` deta hai jab jagah `k` kisi wazan ki aakhri copy ho, aur `k = n` ke liye koi jawab hi nahi deta.
- Saare sawaalon ke liye `run` ek baar banana, to baad ke jawab bahut chhote aate hain.
- `top + 1` ki jagah `top` boxes banana, to sabse bhaari parcel array ke bahar likhta hai.
- Har sawaal ke liye count array saaf karna ya dobara banana. Ye sahi hai, par samay barbaad karta hai: wazan kabhi nahi badalte.

### Hamare tests kaunse edge cases jaanchte hain

Ek parcel; wazan `0` aur `1000000`; saare parcels ek hi wazan ke; saare wazan alag aur `k = n`; aisi jagahen jo kisi wazan ki aakhri copy aur agle ki pehli copy hain; ek hi sawaal kai baar; aur `100000` parcels aur `50` sawaalon wale lambe inputs.

### Related problems

- `values-seen-k-times`: wahi count array, har box par alag test.
- `how-many-unique`: boxes chalo aur bhare boxes gino; ye galat raasta 1 wali "alag wazan" ki ginti hai, jaan-boojh kar use ki hui.
- `most-common-mark`: boxes chalo aur sabse bada rakho.

### Interview follow-ups

- "`10^5` sawaal hain." Har sawaal par `10^6` boxes chalna ab bahut dheema hai. Running totals ek baar, ek walk me, banao aur ek doosre array me rakho; phir har sawaal totals ke us sorted array me ek khoj hai. Tez khoj, binary search, tum stage S3 me seekhoge.
- "Wazan `10^9` tak jaate hain." Har wazan ka ek box namumkin hai. Wazan ek baar sort karo, aur jagah `k` seedhe `s[k - 1]` hai.
- "`k`-th sabse bhaari do." Boxes ko `top` se `0` tak neeche chalo, ya jagah `n - k + 1` poochho.

**Reflection naye idea ko purane se jodta hai: count array chhote roop me ek sorted list hai, aur uspar running total "`k`-th wala" ko "wo pehla box jahan total `k` tak pahunche" me badal deta hai.**
