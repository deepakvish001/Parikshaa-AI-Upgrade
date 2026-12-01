## Samasya

**`n` jersey numbers `a[1..n]` diye hain. Positions ke wo pairs `i < j` gino jinme `a[i] = a[j]`. Ginti 2^31 se aage ja sakti hai, to use 64-bit number ki tarah print karo.**

```
Input:
8
7 3 7 9 3 7 5 7

Output:
7
```

Number 7 4 students ne pehna hai, positions 1, 3, 6 aur 8 par. Inme se koi bhi 2 takraate hain: ye 6 pairs hain. Number 3 2 students ne pehna hai, positions 2 aur 5 par: 1 pair. Numbers 9 aur 5 ek ek baar hain aur kisi se nahi takraate. Kul `6 + 1 = 7` pairs.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karo ki "pair" kya hai, kyunki pairs ginne me hi double counting chhupi hoti hai.

Kahaani: sports day par jerseys mile-jule boxes se nikli, aur kuch numbers ek se zyada baar chhape gaye. Scorer same number wale 2 students me farak nahi kar sakta, to PT teacher jaanna chahte hain ki **students ke kitne pairs takraate hain**. Har takraav ko haath se check karna padta hai.

Statement ko un hisson me todte hain jo maayne rakhte hain:

- **Pair 2 alag students ka hota hai**, positions `i < j`. Koi student khud se nahi takraata.
- **Pair `(i, j)` aur pair `(j, i)` ek hi pair hain.** `i < j` ka matlab hai hum use ek baar ginte hain.
- **Takraav ka matlab barabar numbers**, `a[i] = a[j]`. Aur kuch maayne nahi rakhta: na wo kahan khade hain, na kitni door.
- **Hum 1 number print karte hain**, aise pairs ki ginti.

Ek chhote group par jaldi self-check. Agar 3 students number 4 pehnte hain, to kaunse pairs takraate hain? Students 1 aur 2, 1 aur 3, 2 aur 3: **3 pairs**, 6 nahi (wo har pair ko dono order me ginta), aur 9 nahi (wo har student ko khud ke saath bhi jodta). Ye 3 numbers yaad rakho: 3 sahi hai, 6 aur 9 2 classic galtiyan hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read the numbers -> for each number, how many students wear it -> turn those group sizes into a pair count -> print
```

> **Note:** Kisi bhi "pairs gino" samasya me, pehle 3 barabar values ke 1 group ka jawab haath se nikaalo. Jawab 3, 6 aur 9 turant batate hain ki formula sahi hai, har pair do baar ginta hai, ya item ko khud se pair banane deta hai.

### Input ke baare me sawaal

- Kitne students? **1 se 2 · 10^5 tak.** 1 student ke saath koi pair nahi.
- Jersey number kitna bada? **1 se 10^9 tak.** Number se index hone wale array ke liye bahut bada, to hume map chahiye (ya sorting).
- Kya numbers sorted hain? **Nahi.** Barabar numbers kahin bhi ho sakte hain.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jab saare numbers alag hon.
- Kitna bada ho sakta hai? **Jab saare `n` numbers barabar hon, har pair takraata hai: `n · (n - 1) / 2`.** `n = 2 · 10^5` ke liye ye 19999900000 hai, lagbhag `2 · 10^10`. Sabse bada 32-bit `int` 2147483647 hai, lagbhag `2.1 · 10^9`. To ginti **64-bit honi hi chahiye**: C++ me `long long`, Java me `long`. `n = 65537` barabar numbers par hi ginti 2^31 paar kar jaati hai.
- Kya kai jawab sahi ho sakte hain? **Nahi,** ye ek ginti hai.

Chhote sawaal, par inhone 2 cheezein tay ki: map, kyunki numbers bade hain, aur 64-bit counter, kyunki jawab bada hai.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `7 3 7 9 3 7 5 7` → 7.

**Kyun ye example?** Isme ek bada group hai (4 saat), ek chhota group (2 teen) aur 2 akele. Ye dikhata hai ki jawab groups par ek jod hai, aur akele kuch nahi jodte.

**Example 2:** `12 4 8 15 23` → 0.

**Kyun ye example?** Saare numbers alag hain. Koi pair nahi takraata, aur jawab 0 hai, "kuch nahi" nahi. Formula ko size 1 ke groups ke liye 0 dena chahiye.

**Example 3:** `10 10 10 10 10` → 10.

**Kyun ye example?** Har koi har kisi se takraata hai. 5 students `5 · 4 / 2 = 10` pairs dete hain. Ye chhote roop me worst case hai: `n = 2 · 10^5` ke saath ye 64-bit jawab ban jaata hai.

Example 1 par index 0 se shuru karte hain aur seedhe tareeke se har pair jaanchte hain. Position 1 (7) ko positions 2 se 8 se milao: 3, 6 aur 8 par barabar, to 3 pairs. Position 2 (3) ko 3 se 8 se: 5 par barabar, 1 pair. Position 3 (7) ko 4 se 8 se: 6 aur 8 par barabar, 2 pairs. Position 4 (9): koi nahi. Position 5 (3): uske baad koi nahi. Position 6 (7): 8 par barabar, 1 pair. Positions 7 aur 8: koi nahi. Kul `3 + 1 + 2 + 1 = 7`.

Yahi brute force hai: 2 nested loops, compare, gino.

Observations:

- **Sirf har group ka size maayne rakhta hai.** Positions jawab nahi badalti. Agar ek number `f` students pehnte hain, to wo kahin bhi khade hon, utne hi pairs dete hain.
- **`f` students ka group `f · (f - 1) / 2` pairs deta hai.** `f` me se har student `f - 1` doosron ke saath pair bana sakta hai, jo har pair ko do baar ginta hai, har sire se ek baar; isliye 2 se divide karte hain.
- **Groups aapas me nahi milte.** 7 kabhi 3 se nahi takraata, to total groups par seedha jod hai.
- **To task ban jaata hai: har number kitni baar aata hai, gino.** Ye frequency map hai, 1 pass me bana.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if a[i] == a[j]: pairs = pairs + 1
print pairs
```

Saaf taur par sahi, aur yahi hamara `brute.py` hai. Andar wala loop `i + 1` se shuru hota hai, to har pair ek baar dikhta hai aur koi khud se pair nahi banta. Par ye hamesha saare `n · (n - 1) / 2` pairs dekhta hai, numbers chahe jo hon. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 comparisons** hai. C++ ki seema 1 second hai, jo moti taur par 10^8 se 10^9 seedhe steps hai. Bahut zyada dheema.

### Optimal

Observations khatam karne ke 2 tareeke dete hain, dono hash map ke saath O(n).

**Tareeka 1: frequencies, phir formula.** `freq[x]` banao = kitne students `x` pehnte hain. Phir map ke har `f` ke liye `f · (f - 1) / 2` jodo.

**Tareeka 2: pehle gino, phir jodo.** Students par order me chalo, map `cnt[x]` ke saath = kitne **pehle wale** students `x` pehnte hain. Jab number `x` wala student `j` aata hai, wo theek `cnt[x]` pehle wale students se takraata hai, to jawab me `cnt[x]` jodo. Phir `cnt[x]` me 1 jodo, kyunki student `j` ab apne baad walon ke liye pehle wala student hai.

Dono same total dete hain, kyunki Tareeka 2 me `f` students ka group `0 + 1 + 2 + ... + (f - 1)` jodta hai, aur ye jod theek `f · (f - 1) / 2` hai. Tareeka 2 lesson wala hai, aur yahi aage badhta hai: is chapter ki agli samasyaon me hum barabar numbers nahi balki kisi partner me fit hone wale numbers ginenge, aur "ab tak dekhe partners gino, phir khud ko jodo" wahan bina badle kaam karta hai.

Tareeka 2 se Example 1 chalate hain. Positions 1-based hain.

- Position 1, number 7: `cnt[7] = 0`, 0 jodo. Ab `cnt[7] = 1`. Pairs 0.
- Position 2, number 3: `cnt[3] = 0`, 0 jodo. Ab `cnt[3] = 1`. Pairs 0.
- Position 3, number 7: `cnt[7] = 1`, 1 jodo. Ab `cnt[7] = 2`. Pairs 1.
- Position 4, number 9: `cnt[9] = 0`, 0 jodo. Ab `cnt[9] = 1`. Pairs 1.
- Position 5, number 3: `cnt[3] = 1`, 1 jodo. Ab `cnt[3] = 2`. Pairs 2.
- Position 6, number 7: `cnt[7] = 2`, 2 jodo. Ab `cnt[7] = 3`. Pairs 4.
- Position 7, number 5: `cnt[5] = 0`, 0 jodo. Pairs 4.
- Position 8, number 7: `cnt[7] = 3`, 3 jodo. Ab `cnt[7] = 4`. Pairs 7.

Hum 7 print karte hain. Tareeka 1 se jaancho: `freq` hai `{7: 4, 3: 2, 9: 1, 5: 1}`, aur `4 · 3 / 2 + 2 · 1 / 2 + 0 + 0 = 6 + 1 = 7`. Wahi jawab.

**Ye sahi kyun hai?** Koi bhi takraane wala pair `i < j` lo. Jab walk `j` par pahunchta hai, student `i` pehle hi `cnt[a[j]]` me gina ja chuka hai, to pair step `j` par jud jaata hai, ek baar. Wo step `i` par nahi judta, kyunki tab tak `j` dikha hi nahi tha. Aur koi student khud ke against nahi gina jaata, kyunki `cnt` badhne se pehle padha jaata hai. To har takraane wala pair theek ek baar gina jaata hai, aur kuch aur nahi.

Ek tasveer yahan madad karti hai. Socho students ek ek karke hall me aa rahe hain. Har naya aane wala andar maujood har us insaan se haath milata hai jo same number pehnta hai. Pehla 7 kisi se haath nahi milata, doosra 1 se, teesra 2 se, chautha 3 se. Har haath milana 1 pair hai, aur wo theek ek baar hota hai: 2 students me se baad wala, andar aate hi. `cnt[x]` bas yahi karta hai. Ye un logon ki ginti hai jo tumhare number ke saath pehle se hall me hain, aur tum unse haath milane ke baad hi hall me shaamil hote ho. Example 3 par walk 0, 1, 2, 3 aur 4 jodta hai, jo 10 hai, `5 · 4 / 2` jitna hi.

Ab lalchaane wale galat raaste.

Pehla hai **jodo, phir gino**: pehle `cnt[x]` badhao, phir naya `cnt[x]` jodo. Bas 2 lines ki adla-badli hai, aur ye maasoom lagta hai. **Lekin ye galat jawab hai!** Example 2 par, jahan koi nahi takraata, ye 5 print karta hai, aur Example 1 par 15. Ab har student khud ke saath bhi pair banata hai, to `f` ka group `1 + 2 + ... + f = f · (f + 1) / 2` jodta hai. Hamare 3 ke group par ye 6 deta hai. Self-check yaad karo: agar 3 ka group 6 deta hai, to tumne self-pairs gine. Seekh: count padho, phir update karo.

Doosra hai Tareeka 1 me **2 se divide karna bhoolna**: `f · (f - 1)` jodna. Ye `(i, j)` aur `(j, i)` ko 2 pairs ginta hai. Example 3 par ye 20 print karta hai. 3 ke group par 6 deta hai. Seekh: "`f` students, har ek ke `f - 1` partners" har pair ko dono siron se ginta hai.

Teesra hai **32-bit counter**. Har sample par jawab chhota hai, aur `int` chal jaata hai. 2 · 10^5 barabar numbers ke saath sahi jawab 19999900000 hai; `int` ghoom kar galat number print karta hai. Java me ye chupchaap ghoomta hai; C++ me signed overflow undefined hai. Seekh: jab jawab pairs ki ginti ho, type chunne se pehle `n^2 / 2` ka andaaza lagao.

> **Note:** C++ me `int f` ke saath `f * (f - 1) / 2` multiplication ke andar hi overflow hota hai jab `f` lagbhag 46341 se upar ho, chahe result `long long` me store karo. `f` ko hi `long long` banao, ya multiply se pehle cast karo.

Sorting ka kya? Numbers sort karo; barabar numbers phir runs me khade hote hain, aur length `f` ka run `f · (f - 1) / 2` deta hai. Ye O(n log n) hai, thoda dheema par bina kisi hash map ke. Hamara C program aise hi karta hai, kyunki C ki library me map nahi hai. Yahan dono theek hain.

Aur count array? Agar numbers zyada se zyada, maan lo, 10^6 hote, to array `cnt[0..10^6]` map ki jagah le leta aur tez hota. Yahan wo 10^9 tak jaate hain, to utne size ka array memory me fit nahi hota. Yahi lesson wali rekha hai: values chhoti aur ghani hon to array, badi ya bikhri hon to map.

**C++: pehle gino, phir jodo, 64-bit total ke saath.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int j = 0; j < n; j++) {
    long long x = a[j];
    auto it = cnt.find(x);
    if (it == cnt.end()) {
        cnt[x] = 1;
    } else {
        pairs += it->second;
        it->second += 1;
    }
}
cout << pairs << "\n";
```

`find` ek iterator deta hai, to wahi lookup count padhta bhi hai aur update bhi karta hai: har student par 2 ki jagah 1 hash calculation.

**Java: wahi `HashMap` ke saath.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int j = 0; j < n; j++) {
    long x = a[j];
    Integer c = cnt.get(x);
    if (c == null) {
        cnt.put(x, 1);
    } else {
        pairs += c;
        cnt.put(x, c + 1);
    }
}
System.out.println(pairs);
```

`pairs` ek `long` hai, to `pairs += c` ek `int` ko 64 bits me jodta hai. Ek akela count `c` zyada se zyada 2 · 10^5 hai aur `int` me fit hota hai; sirf total ko 64 bits chahiye. Purana count padhne ke baad, update likhne ka chhota tareeka `cnt.merge(x, 1, Integer::sum)` hai.

## Code likho

Plan 1 line me aa jaata hai: pehle wali copies gino, unhe jodo, phir khud ko gino. Sanity checks:

- Kya total 64-bit hai?
- Kya tum `cnt[x]` ko badhane se **pehle** padhte ho?
- Agar formula use karte ho, to kya wo `f · (f - 1) / 2` hai, `f` 64 bits me?
- Kya 1 ka group 0 jodta hai, aur khaali jawab `0` print karta hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs hash map ke saath count-first walk use karte hain. C program `qsort` se sort karta hai aur barabar numbers ke har run ke liye `f · (f - 1) / 2` jodta hai. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to sabse bada jawab, lagbhag 2 · 10^10, surakshit hai.

## Jaancho aur seekho

Example 1 par code chalao aur counts ko badhte dekho.

[[visual:jersey-dry-run]]

Naye numbers bas 1 ka count kholte hain. Har repeat pehle wali copies ki ginti jodta hai: doosre 7 ke liye 1, doosre 3 ke liye 1, teesre 7 ke liye 2, aur chauthe 7 ke liye 3. Total 7 hai.

**Time complexity:** average O(n). Har student hash map me 1 lookup aur 1 update leta hai. `n = 2 · 10^5` ke liye ye lagbhag 4 · 10^5 map operations hain, jabki brute force 2 · 10^10 comparisons karta hai. Sorting wala version O(n log n) hai, lagbhag 3.6 · 10^6 comparisons.

**Space complexity:** map ke liye O(n), har alag number ki 1 entry.

Dilchasp observations:

- **Barabar values ke pairs sirf group sizes par tike hain.** Positions maayne nahi rakhti.
- **`0 + 1 + ... + (f - 1) = f · (f - 1) / 2`.** Walk aur formula ek hi jod hain, alag tarah se group kiye.
- **Pehle gino, phir khud ko jodo.** Yahi order self-pairs aur double counting rokta hai, aur har "partner wale pairs" samasya me saath chalta hai.
- **3 ka group perfect self-check hai:** 3 sahi, 6 double counted, 9 self-pairs ke saath.
- **Jawab `n^2` ki tarah badhta hai, jabki input `n` ki tarah.** Isiliye 64-bit counter chahiye.

Humne kaise test kiya:

- Brute force ne, jo har pair jaanchta hai, har chhota test jaancha.
- Jin tests me saare numbers barabar hain aur `n` 2 · 10^5 tak hai, wo jawab lagbhag 2 · 10^10 banate hain aur 32-bit counter pakadte hain.
- Size 2 aur 3 ke groups wale tests "jodo, phir gino" aur 2 se divide bhoolna pakadte hain.
- Saare alag numbers wale tests jaanchte hain ki jawab 0 ho sakta hai.
- 10^9 tak ke numbers wale tests pakka karte hain ki number se index hone wala seedha array option nahi hai.

Aam galtiyan:

- `int` counter, ya `int f` ke saath `f * (f - 1)`.
- Count padhne se pehle badhana.
- 2 se divide bhoolna.
- 2 loops se saare pairs compare karna: sahi, par bahut dheema.

Is chapter ki related samasyaein: `tiffin-pair-earliest` (diye gaye sum wala pehla pair, pehli positions ke map ke saath), `mirror-word-pairs` (word ka partner uska ulta hai, isi tarah gina), aur `matching-domino-pairs` (partner ek normalised key se milta hai).

Interview follow-ups:

- **Agar pair tabhi gine jab 2 students kam se kam `d` positions door hon?** `j` ko baayein se daayein chalao, aur `a[j - d]` ko counts me tabhi jodo jab wo range me aaye. Tab `cnt[x]` sirf kaafi door wali pehle ki copies rakhta hai.
- **Agar bahut saari ranges `[l, r]` ke andar `a[i] = a[j]` wale pairs ki ginti chahiye?** Ye kahin mushkil samasya hai; isme queries ka offline order chahiye, jo bahut baad me aata hai.
- **Agar numbers chhote hon, maan lo zyada se zyada 10^6?** Map ki jagah count array lo. Wahi idea, practice me tez.
- **Agar barabar numbers wale triples `i < j < k` chahiye?** `f` ka group `f · (f - 1) · (f - 2) / 6` deta hai. Walk me har number ke liye pairs ka ek doosra count rakho.

**Revision card:** `cnt[x]` = `x` ki pehle wali copies; har `x` ke liye: `pairs += cnt[x]`, phir `cnt[x] += 1`. Ya `freq`, phir `f · (f - 1) / 2` ka jod. 64-bit total. 3 ka group: 3 sahi hai, 6 matlab double counting, 9 matlab self-pairs.

**Pairs ginna ab tak dekhe partners ginna hai: count padho, use jodo, phir khud ko gino, aur total ko 64 bits do.**
