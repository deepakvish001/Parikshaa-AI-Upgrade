## Samasya

**`n` alag roll numbers diye hain, jinme har ek sorted order me apni jagah se zyada se zyada `k` jagah door hai. Unhe badhte order me print karo. Is baat ka faayda uthao ki list lagbhag sorted hai: insertion sort ye O(n · k) me karta hai.**

```
Input:
8 2
4102 4101 4103 4105 4104 4108 4106 4107

Output:
4101 4102 4103 4104 4105 4106 4107 4108
```

Pehle vaada check karo. 4108 6th likha hai, par sorted sheet me 8th hai: 2 jagah door. 4101 2nd likha hai aur 1st ka hai: 1 jagah door. Baaki har roll number zyada se zyada 1 jagah door hai. To `k = 2` sach hai, aur hum sorted sheet print karte hain.

## Samasya samjho

Turant code par mat koodo. Yahan output bas "list, sorted" hai, to asli sawaal sirf ek hai: **`k` wala vaada humein kya deta hai?**

Chalo vaade ko pakka karte hain. Roll numbers ko dimaag me sort karo. Kisi roll number ki **sorted jagah** us sorted list me uski position hai: sabse chhote ki jagah 1, agle ki jagah 2, aur aise hi. Kyunki saare roll numbers alag hain, har number ki theek 1 sorted jagah hai. Vaada kehta hai: **agar `a[i]` ki sorted jagah `p` hai, to `|i - p| ≤ k`.** Number bahut upar ya bahut neeche ho sakta hai, par kabhi `k` jagah se zyada nahi.

`k = 0` par har number theek apni jagah par hai, to sheet pehle se sorted hai. `k = n - 1` par vaada kuch nahi kehta, kyunki koi number `n - 1` jagah se zyada door ho hi nahi sakta. Yahan `k ≤ 10`, jo `n ≤ 10^5` ke saamne bahut chhota hai. Is problem ki poori kahani yahi fark hai.

Ab wo details jo output tay karti hain:

- **Saare roll numbers alag hain.** Koi tie nahi, aur sorted order unique hai.
- **Hum saare `n` numbers, sorted, 1 line par print karte hain.**
- **`k` ek vaada hai, task nahi.** Hume use check nahi karna; judge ke tests hamesha use nibhaate hain. Hum use sirf ye jaanne ke liye use karte hain ki hamara sort tez hoga.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, a -> sort a (in a way that is fast when a is almost sorted) -> print a
```

> **Note:** Jab koi constraint baaki ke saamne ajeeb tarah chhota dikhe, jaise `n ≤ 10^5` ke saamne `k ≤ 10`, to wo ek hint hai. Poochho: "kaunsa algorithm tab tez hota hai jab ye number chhota ho?" Jawab aksar sochaa hua hal bata deta hai.

### Input ke baare me sawaal

- Kitne roll numbers? **1 se 10^5 tak.**
- `k` kitna bada? **0 se 10 tak.** Ye `n` se bada bhi ho sakta hai; tab ye kuch vaada nahi karta.
- Ek roll number kitna bada? **1 se 10^6 tak.** Ye `int` me aata hai.
- Kya roll numbers dohra sakte hain? **Nahi.** Sab alag hain.
- Kya sheet hamesha lagbhag sorted hai? **Haan.** Har test vaada `|i - p| ≤ k` nibhaata hai.

### Output ke baare me sawaal

- Kitne numbers? **Theek `n`.**
- Kya kai output sahi ho sakte hain? **Nahi.** Alag numbers ka sirf 1 sorted order hai.
- Kya hamesha jawab hai? **Haan,** `n = 1` par bhi.

Chhote sawaal, aur zaroori jawab `k` wala hai: wo chhota hai, aur guaranteed hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 8, k = 2`, roll numbers `4102 4101 4103 4105 4104 4108 4106 4107` → `4101 4102 ... 4108`.

**Kyun ye example?** Isme 3 tarah ke roll numbers mile hain: kuch apni jagah par (4103), kuch 1 jagah hate hue (4101, 4102), aur ek theek `k = 2` jagah hata hua (4108). Ye dimaag me sort karne layak chhota hai, aur kaam ginne layak lamba.

**Example 2:** `n = 5, k = 0`, roll numbers `7 19 23 40 52` → wahi line.

**Kyun ye example?** `k = 0` matlab pehle se sorted. Har sahi sort input hi print karta hai. Ye insertion sort ka best case bhi dikhata hai: koi number hilta hi nahi.

**Example 3:** `n = 6, k = 3`, roll numbers `20 30 40 10 60 50` → `10 20 30 40 50 60`.

**Kyun ye example?** 10 4th likha hai par 1st ka hai, theek `k = 3` jagah door. Wahan pahunchne ke liye use 3 bade numbers, 40, 30 aur 20, ke paar jaana hai. Jo hal sochta hai "zyada se zyada `k - 1` moves kaafi hain" wo 10 ko ek jagah pehle rok deta hai.

Chalo Example 1 par index 0 se shuru karte hain aur insertion sort haath se chalaate hain. Insertion sort list ka aagla hissa sorted rakhta hai aur agla number, **key**, leta hai, aur apne aage ke har bade number ko 1 jagah peeche khiskaata hai jab tak use apni jagah na mil jaaye.

- Key 4101 (position 2). Aage: 4102, bada, peeche khiskta hai. Aage aur kuch nahi. 4101 position 1 par aata hai. **1 shift.**
- Key 4103. Aage: 4102, bada nahi. **0 shifts.**
- Key 4105. Aage: 4103, bada nahi. **0 shifts.**
- Key 4104. Aage: 4105, bada, peeche khiskta hai; phir 4103, bada nahi. **1 shift.**
- Key 4108. Aage: 4105, bada nahi. **0 shifts.**
- Key 4106. Aage: 4108, bada, khiskta hai; phir 4105, ruko. **1 shift.**
- Key 4107. Aage: 4108, bada, khiskta hai; phir 4106, ruko. **1 shift.**

Ho gaya: `4101 4102 4103 4104 4105 4106 4107 4108`, 8 numbers ke liye sirf **4 shifts**. Ise 8 ki poori ulti list se milao, jise `8 · 7 / 2 = 28` shifts chahiye.

Observations:

- **Insertion sort ka kaam shifts ki ginti hai.** Har shift 1 bade number ko 1 chhote ke paar le jaata hai, to total galat order wale jodon ki ginti hai, yaani **inversions**. Isiliye insertion sort O(n + inversions) hai.
- **Is sheet me kisi key ko 1 se zyada shift nahi chahiye tha,** jabki `k = 2`. Example 3 me key 10 ko theek 3 = `k` shifts chahiye.
- **Agar har key ko zyada se zyada `k` shifts chahiye, to poora sort zyada se zyada `n · k` shifts hai.** `n = 10^5` aur `k = 10` ke saath ye 10^6 hai, bahut chhota.
- **Doosre simple sorts ko farak nahi padta.** Selection sort hamesha list ka poora baaki hissa scan karta hai, chahe wo kitni bhi sorted ho.

### Brute force

Seedha tareeka `k` ko poori tarah nazarandaaz karta hai: library sort bulao.

```
sort(a)
print a
```

Ye saaf sahi hai, aur tez hai: O(n log n), `n = 10^5` par lagbhag 1.7 · 10^6 comparisons. Ye yahan har test paas karta hai. To imaandaari se kahein: **ye problem insertion sort par majboor nahi karti.** Library sort theek hai, aur contest me tum ise likhkar aage badh sakte ho. Yahi hamara `brute.py` hai.

Jo paas *nahi* hota wo haath se likha O(n^2) sort hai jo dhaanche ko nazarandaaz kare. Jaise selection sort har position ke liye baaki ka minimum dhoondhta hai: `n · (n - 1) / 2` comparisons, `n = 10^5` par lagbhag **5 · 10^9**, sheet lagbhag sorted ho ya na ho. Ye har bhasha me time limit se bahut upar hai. Early stop ke bina bubble sort bhi utna hi bura hai.

To insertion sort wala jawab kyun seekhein? Kyunki ye is chapter ka asli hunar dikhata hai: **input dekhkar jaanna ki kaunsa simple algorithm us par tez hai, saboot ke saath.** Bahut si asli lists lagbhag sorted hoti hain (samay ke hisaab se logs, kuch naye entries wali sorted list), aur library sorts khud isi wajah se chhote ya lagbhag sorted tukdon par insertion sort use karte hain.

> **Note:** "O(n^2) sort" ek worst-case label hai. Insertion sort ki asli cost input par nirbhar hai: sorted par O(n), ulti par O(n^2), aur beech me kuch bhi. Selection sort ki cost input par bilkul nirbhar nahi. Dono labels seekho aur ye bhi ki kab kaun kaatta hai.

### Optimal

Seedha insertion sort likho:

```
for i = 1 to n - 1:
    key = a[i]
    j = i - 1
    while j >= 0 and a[j] > key:
        a[j + 1] = a[j]
        j = j - 1
    a[j + 1] = key
```

Isme kahin `k` use nahi hota. Sawaal sirf ye hai ki hamare input par ye kitne shifts karta hai. Chalo seema saabit karte hain.

**Daava:** jab insertion sort position `i` wali key leta hai, to uske aage zyada se zyada `k` numbers bade hain.

**Kyun?** Yahan positions 0-based hain, aur sorted jagah bhi. Maano key ki sorted jagah `p` hai, to `|i - p| ≤ k`, matlab `p ≥ i - k`. Ab un numbers ko dekho jinki sorted jagah **`i - k` se kam** hai. Aise har number ki sorted jagah `s ≤ i - k - 1` hai, to vaade se wo zyada se zyada `s + k ≤ i - 1` position par baitha hai. To wo sab **key ke aage** hain. Aur kyunki `s < i - k ≤ p`, unme se har ek **key se chhota** hai. Wo theek `i - k` hain (jagah `0` se `i - k - 1`; agar `i - k` 0 ya kam hai, to aise koi nahi, aur daava aasan hai, kyunki aage kul `i ≤ k` numbers hi hain). Key ke aage kul `i` numbers hain, aur unme se kam se kam `i - k` chhote hain. To zyada se zyada `k` bade hain. Har shift theek 1 bade number ke paar jaata hai, to key **zyada se zyada `k` shifts** karti hai.

To poora sort zyada se zyada `n · k` shifts karta hai, aur har key par 1 fail hua comparison: **O(n · k)**, zyada se zyada lagbhag 10^6 kadam. Kaagaz par O(n log n) se tez jab `k` `log n` se chhota ho, jo yahan hai: `log2(10^5)` lagbhag 17 hai.

Example 3 dikhata hai ki seema tight hai. Position 3 (0-based) wali key 10 ki sorted jagah 0 hai, theek `k = 3` jagah door. Uske aage 20, 30 aur 40 hain, sab bade: 3 shifts, theek `k`.

Chalo Example 3 chalaate hain:

- Key 30: 20 bada nahi. 0 shifts.
- Key 40: 30 bada nahi. 0 shifts.
- Key 10: 40, 30, 20 bade hain, sab peeche khiskte hain, aur 10 position 1 par aata hai. 3 shifts.
- Key 60: 40 bada nahi. 0 shifts.
- Key 50: 60 bada hai aur khiskta hai; 40 nahi. 1 shift.

Nateeja `10 20 30 40 50 60`, kul 4 shifts, aur `4 ≤ n · k = 18`.

Ab lalchaane wale galat raaste.

Pehla hai vaade se loop ki "madad" karna. "Koi number `k` se zyada door nahi, to mujhe sirf `k` jagah peeche dekhna hai." Phir loop me ek extra shart aati hai, aur use 1 se galat karna aasan hai: `while (j >= 0 && j > i - k && a[j] > key)`. Ye `j` ko `i - k + 1` tak hi jaane deta hai, jo sirf `k - 1` shifts hain. Example 1 par ye phir bhi chalta hai, kyunki kisi key ko 2 shifts nahi chahiye. **Lekin ye galat jawab hai!** Example 3 par key 10 40 aur 30 ke paar jaakar ruk jaati hai, aur `20 10 30 40 50 60` deti hai. Seekh: seedha loop pehle se tez hai, kyunki upar ka saboot use baandhta hai. Extra seemaayein khatra badhaati hain aur kuch nahi deti.

Doosra galat raasta blocks sort karna hai. "Har number apni jagah se `k` ke andar hai, to list ko `k + 1` ke blocks me kaato aur har ek sort karo." Sahi lagta hai, par ek block ke ant ke paas ka number agle block ka ho sakta hai. `k = 1` aur `1 3 2 4` ke saath blocks `1 3` aur `2 4` hain, dono pehle se sorted, to kuch nahi badalta, par 3 aur 2 galat order me hain. Vaada har number ki doori ke baare me hai, blocks ke baare me nahi.

Teesra galat raasta galat simple sort chunna hai. Selection sort aur poora bubble sort har input par O(n^2) hain. `n = 10^5` ke saath wo lagbhag 5 · 10^9 comparisons karte hain aur time out hote hain, chahe sheet lagbhag sorted ho. Insertion sort wo hai jo input ke hisaab se dhalta hai.

**C++: seedha insertion sort, tez output ke saath.**

```cpp
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = key;
}
```

2 sharton ka order zaroori hai: `j >= 0` pehle check hota hai, to `a[j]` kabhi `j = -1` ke saath nahi padha jaata. 10^5 numbers print karna tez hai agar tum 1 string banao aur ek baar print karo.

**Java: wahi loop `int[]` par.**

```java
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = key;
}
```

Input `In` reader se padho aur `StringBuilder` se print karo: yahan dheema hissa 10^5 numbers ka andar-bahar hai, sort nahi.

## Code likho

Agar example aur saboot saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya bahar ka loop index 1 se shuru hokar `n - 1` tak jaata hai?
- Kya shart `j >= 0` `a[j] > key` se pehle check hoti hai?
- Kya `j > i - k` jaisi koi extra seema nahi hai?
- Kya key loop ke baad `a[j + 1]` par waapas likhi jaati hai?
- Kya hum saare `n` numbers tez print karte hain?

[[code-tabs]]

Saare 5 programs wahi seedha insertion sort chalaate hain aur phir list print karte hain. Inme se koi `k` use nahi karta: vaada sirf ye guarantee karta hai ki loop zyada se zyada `n · k ≤ 10^6` shifts karta hai. Python me bhi, jahan 1 loop kadam dheema hai, ye limit se kaafi neeche hai. Library sort bhi har bhasha me paas hota.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har key ke shifts ginte hain.

[[visual:gate-sheet-dry-run]]

7 keys me se 4 1 bade number ke paar jaati hain, baaki 3 kisi ke nahi. Koi key `k = 2` ki seema ke paas bhi nahi aati.

**Time complexity:** O(n · k). `n - 1` keys me se har ek zyada se zyada `k` shifts aur 1 aakhri comparison karti hai. `n = 10^5` aur `k = 10` par ye zyada se zyada lagbhag 1.1 · 10^6 kadam hain, jabki selection sort ke 5 · 10^9.

**Space complexity:** O(1) extra. Input aur output buffers ke alawa sort in place kaam karta hai.

Dilchasp observations:

- **Insertion sort O(n + inversions) leta hai.** Lagbhag sorted list me kam inversions hote hain.
- **"Zyada se zyada `k` door" ka matlab hai aage zyada se zyada `k` bade numbers.** Saboot sirf un numbers ko use karta hai jinki jagah `i - k` se neeche hai.
- **Seema tight hai.** Jo number theek `k` jagah bahut neeche hai use theek `k` shifts chahiye.
- **Chhota constraint ek hint hai.** `n ≤ 10^5` ke saath `k ≤ 10` O(n · k) idea ki taraf ishaara karta hai.
- **Har O(n^2) sort barabar nahi.** Selection sort input ko nazarandaaz karta hai; insertion sort uske hisaab se dhalta hai.

Humne kaise test kiya:

- Brute force, library sort, ne har test check kiya.
- Jin tests me number theek `k` jagah bahut neeche hai, wo `k - 1` shifts tak seemit loop ko pakadte hain.
- Jin tests me padosi block ki seema ke aar-paar swap hain, wo `k + 1` ke blocks sort karna pakadte hain.
- `n = 10^5` wale tests selection sort se lagbhag 5 · 10^9 comparisons karwaate hain.
- `k = 0`, `n` se bada `k`, poori ulti chhoti list aur ulte blocks wale tests vaade ke sire check karte hain.

Aam galtiyan:

- Loop me `j > i - k` jodna aur sirf `k - 1` shifts allow karna.
- `k + 1` numbers ke har block ko alag sort karna.
- Selection sort ya early stop ke bina bubble sort use karna.
- `j >= 0` se pehle `a[j] > key` check karna, jo `a[-1]` padhta hai.
- 10^5 numbers dheeme output se ek-ek karke print karna.

Is chapter ke related problems: `insertion-shift-tally` (insertion sort ke shifts theek-theek gino), `register-after-k-insertions` (insertion sort ko `k` steps ke baad roko) aur `bubble-rounds-early-stop` (bubble sort ko kitne passes chahiye, jo bhi chhota hai jab numbers apni jagah ke paas hon).

Interview follow-ups:

- **Agar `k` `n` tak ho sakta?** Tab insertion sort worst case me O(n^2) hai. `k + 1` size ka min-heap use karo: pehle `k + 1` numbers daalo, phir baar-baar sabse chhota nikaalo aur agla daalo. Ye O(n log k) hai, aur kisi bhi `k` par chalta hai.
- **Agar roll numbers dohra sakte?** Sorted jagah stable order se define karo aur wahi saboot chalta hai; `>` wala insertion sort barabar numbers ko unke order me rakhta hai.
- **Yahan early stop wale bubble sort ko kitne passes chahiye?** Ek number har pass me zyada se zyada 1 jagah aage badhta hai, to zyada se zyada `k` passes aur 1 aakhri bina swap wala pass: ye bhi O(n · k).
- **Agar sirf vaada check karna ho?** Copy sort karo, map se har number ki jagah dhoondho, aur `|i - p|` ko `k` se milao. Hamara input validator yahi karta hai.
- **Agar data stream me aaye aur jaldi se jaldi sorted output dena ho?** `k + 1` size ka heap `k + 1` numbers aate hi sabse chhota print kar sakta hai, kyunki baad ka koi number usse chhota nahi ho sakta.

**Revision card:** har number apni sorted jagah se zyada se zyada `k` door → uske aage zyada se zyada `k` bade numbers → insertion sort zyada se zyada `n · k` shifts karta hai; seedha loop, koi extra seema nahi; O(n · k), in place; library sort bhi paas hota hai.

**Simple algorithm input ke hisaab se tez ya dheema hota hai: saabit karo ki wo tumhare input par kitna kaam karta hai, aur "O(n^2) sort" bhi mez par sabse accha auzaar ban sakta hai.**
