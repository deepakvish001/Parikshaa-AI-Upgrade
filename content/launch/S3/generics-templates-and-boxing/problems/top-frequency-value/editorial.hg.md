## Samasya

**Tumhe `n` readings milti hain. Wo reading print karo jo sabse zyada baar aati hai, aur uski ginti. Agar kai readings ki top ginti barabar ho, to unme sabse chhoti print karo.**

```
Input:
7
4 -2 4 9 -2 4 7

Output:
4 3
```

Reading 4 teen yaani 3 baar aati hai. −2 2 baar aati hai, aur 9 aur 7 har ek 1 baar. Koi aur reading paas bhi nahi aati, isliye jawab `4 3` hai.

## Samasya samjho

Turant code par mat koodo. "Sabse aam value dhoondho" ek line ka kaam lagta hai. Asli baatein tie ke niyam aur input ke size me hain. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Interview me kisi bhi "best dhoondho" wale kaam ke liye hamesha poochho "tie ho to kya?" Yahan statement jawab deta hai: sabse chhoti reading jeetti hai. Jo hal is line ko nazarandaaz kare, wo har tie par galat hai.

Statement ko tod kar dekho:

- **Hum ginte hain ki har reading kitni baar aati hai.** Ginti ke liye input me readings ka order maayne nahi rakhta.
- **Jawab sabse badi ginti wali reading hai,** us ginti ke saath print hoti hai.
- **Tie sabse chhoti reading ko jaata hai.** Number ke roop me chhoti, to −5 2 se chhota hai.
- **Readings negative ho sakti hain.** Reading reference weight se farak hai, isliye −2 ek normal value hai.

Hal pata nahi, par dhaancha pata hai:

```
read n readings -> find how often each one appears -> pick the top count, smallest reading on a tie -> print
```

### Input ke sawaal

- Kitni readings? **1 se 10^5 tak.**
- Reading kitni badi? **−10^9 se 10^9 tak.** 32-bit `int` 2147483647 tak rakhta hai, isliye `int` kaafi hai.
- Kya readings dohra sakti hain? **Haan, poori baat yahi hai.** Ek reading 1 baar se lekar n baar tak aa sakti hai.
- Kya saari readings alag ho sakti hain? **Haan.** Tab har ginti 1 hai, aur jawab sabse chhoti reading hai, ginti 1.

### Output ke sawaal

- Kya jawab ek hi hai? **Haan.** Tie ka niyam barabar ginti me faisla karta hai, aur 2 alag readings dono sabse chhoti nahi ho sakti.
- Ginti kitni badi? **Zyada se zyada n = 10^5.** Ye `int` me aati hai.
- Kya input ka order maayne rakhta hai? **Nahi.** Sirf ye ki har reading kitni baar aati hai. Ye ek ishaara hai: madad mile to hum readings ka order badal sakte hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote case haath se karte hain.

**Example 1:** `4 -2 4 9 -2 4 7` → `4 3`.

**Kyun ye example?** Ek saaf vijeta hai, aur doosre number par ek negative reading hai. Ye jaanchta hai ki tie aane se pehle hum sahi gin rahe hain.

**Example 2:** `500 300 500 300 800 800` → `300 2`.

**Kyun ye example?** Teeno yaani 3 readings 2 baar aati hain. Sirf tie ka niyam faisla kar sakta hai, aur wo 300 chunta hai. Ye values 127 se upar bhi hain, aur jaldi dekhenge ki Java me ye kyun maayne rakhta hai.

**Example 3:** `9 8 7 6 5` → `5 1`.

**Kyun ye example?** Har reading alag hai, isliye har ginti 1 hai. Jawab sabse chhoti reading hai, bhale hi wo input me aakhri ho.

**Example 4:** `7 7 7 7 7` → `7 5`.

**Kyun ye example?** Sirf 1 alag reading hai. Uski ginti n hai, sabse badi mumkin ginti.

Haath se humne kaise gina? Example 1 ke liye shayad humne pehle readings kram se likhi: −2, −2, 4, 4, 4, 7, 9. Tab ginna aasaan hai. Barabar readings paas-paas khadi hain, isliye har value 1 **block** banati hai, aur value ki ginti uske block ki lambai hai.

Chalo Example 1 isi tarah chalate hain. Sort karke list hai `-2 -2 4 4 4 7 9`.

- −2 ka block index 0 se 1 tak: ginti 2. Ye pehla block hai, to best = −2, ginti 2.
- 4 ka block index 2 se 4 tak: ginti 3. 3 2 se zyada hai, to best = 4, ginti 3.
- 7 ka block index 5 par: ginti 1. 3 se zyada nahi, to kuch nahi badalta.
- 9 ka block index 6 par: ginti 1. Kuch nahi badalta.

Jawab `4 3` hai.

Observations:

- Sort ke baad har alag reading 1 block hai, aur saare blocks hum 1 walk me naap sakte hain.
- Block ki lambai 1 ho sakti hai. Jo reading ek baar aati hai wo bhi block hai, aur jab saari ginti 1 ho to wahi jawab bhi hai.
- Hum sabse chhoti reading se sabse badi ki taraf chalte hain.
- To agar baad wale block ki ginti ab tak ke best ke **barabar** hai, to uski reading **badi** hai. Tie ka niyam kehta hai ki pehle wali, chhoti reading rehni chahiye.

Ab lalchane wala galat mod. `if (count >= bestCount)` likhna natural lagta hai, "kam se kam utna achha, to le lo". **Lekin ye galat jawab deta hai!** Example 2 isse chalao. Sort karke: `300 300 500 500 800 800`. 300 ke block ki ginti 2 hai aur wo best banta hai. 500 ke block ki ginti bhi 2 hai, aur `>=` use 300 ki jagah lene deta hai. Phir 800 500 ki jagah le leta hai. Program `800 2` print karta hai, sabse **badi** tied reading, niyam ka bilkul ulta. `>` ke saath 500 aur 800 300 ki jagah nahi le sakte, aur hum `300 2` print karte hain.

`>` hamesha sahi kyun hai? Top ginti wali readings lo. Hamari walk unme se sabse chhoti se pehle milti hai, kyunki list sorted hai. Us waqt uski ginti pichhli har ginti se badi hai, isliye wo best banti hai. Baad ke har block ki ginti zyada se zyada utni hi hai, isliye `>` use kabhi nahi badalta. Aakhir me best top ginti wali sabse chhoti reading hai.

### Brute force

Seedha tareeka sort nahi karta. Har reading ke liye poori list scan karo aur gino wo kitni baar aati hai. Tie ke niyam ke saath best rakho:

```
best = none
for each reading v:
    c = number of readings equal to v      # a full pass over the list
    if c > bestCount or (c == bestCount and v < best):
        best, bestCount = v, c
```

Ye saaf-saaf sahi hai: ye har reading ki sachchi ginti nikaalta hai aur sabki tulna karta hai. Dikkat speed ki hai. n readings me se har ek poore n steps ka pass leti hai, to kaam n · n = n^2 hai. n = 10^5 ke liye ye 10^10 comparisons hain. 10^9 simple steps per second par bhi ye C++ me lagbhag 10 second hai, aur Python me kahin zyada. Limit 1 second hai.

> **Note:** "Har item ke liye saare items scan karo" sabse aam chhupa hua O(n^2) hai. Loop ke andar Python ka `list.count` ya Java ka `Collections.frequency` jaisa library call bhi har baar poora pass hai. Wo bas andar wala loop chhupa deta hai.

Brute force phir bhi rakhte hain. Ye chhota hai aur saaf sahi hai, isliye chhote tests par fast hal ko jaanchta hai.

Counting array ka kya, har reading ke liye `cnt[v]++`? Ye O(n) hai aur tab achha chalta hai jab values chhoti hon, jaise 0 se 100 tak ke marks. Yahan reading −10^9 se 10^9 tak kuch bhi ho sakti hai. Matlab 2 · 10^9 + 1 mumkin values, to array ko lagbhag 8 GB ke `int` counters chahiye. Unme se zyadatar 0 hi rahenge, kyunki readings sirf 10^5 hain. Is idea ko values ki range rokti hai, unki ginti nahi.

### Optimal

Readings sort karo, phir blocks par chalo. Sort lagbhag n · log2(n) comparisons karta hai. n = 10^5 ke liye log2(n) lagbhag 17 hai, to ye lagbhag 1.7 · 10^6 comparisons hain. Walk O(n) hai: andar wala loop `j` ko aage badhata hai, aur bahar wala loop `i` ko `j` par kooda deta hai, isliye har index ek baar dekha jaata hai. Kul O(n log n), 10^10 se bahut neeche.

**C++ template.** Walk ko farak nahi padta ki reading kya hai. Use type se sirf 2 cheezein chahiye: `<`, taaki `sort` items ko kram me laga sake, aur `==`, taaki walk dekh sake ki block kahan khatam hota hai. To hum ise ek baar likhte hain, kisi bhi type `T` ke liye:

```cpp
template <typename T>
pair<T, int> mostFrequent(vector<T>& items) {
    sort(items.begin(), items.end());
    T best = items[0];
    int bestCount = 0;
    size_t i = 0;
    while (i < items.size()) {
        size_t j = i;
        while (j < items.size() && items[j] == items[i]) j++;
        int count = (int)(j - i);
        if (count > bestCount) { best = items[i]; bestCount = count; }
        i = j;
    }
    return {best, bestCount};
}
```

`main` ise `vector<int>` ke saath bulata hai, to compiler `T = int` wala version banata hai. Yahi function, bina badle, `vector<long long>` ya product codes ke `vector<string>` par bhi chalta: strings me bhi `<` aur `==` hain. Template ek vaada hai: "mujhe in operations wala koi bhi type do, aur main chalunga". Agar tum ise aise type ke saath bulao jisme `<` nahi, to program compile nahi hota.

2 chhoti baatein. Vector reference se pass hota hai, `vector<T>&`, to hum pehle 10^5 values copy karne ki jagah caller ka vector hi sort karte hain. Aur `bestCount` 0 se shuru hota hai, isliye pehla block hamesha best banta hai.

**Java ka chunaav: jaan-boojh kar `int[]`.** Java generics ko object types chahiye, isliye generic version `Integer` lega. Reference aisa nahi karta. Wo readings ko simple `int[]` me padhta hai aur `Arrays.sort(a)` bulata hai. Ye soch-samajh kar chuna gaya primitive hai, 3 kaaranon se.

- **Memory.** 10^5 values ka `int[]` 400 KB leta hai. `Integer[]` 10^5 references aur lagbhag 16 bytes ke 10^5 tak alag objects leta hai: lagbhag 2 MB, 5 guna zyada.
- **Speed.** `int[]` par `Arrays.sort` raw numbers ko wahi compare karta hai. `Integer[]` par wo `compareTo` se objects compare karta hai aur har box tak pahunchne ke liye heap me idhar-udhar koodta hai.
- **Sahi hona.** `int` values par `a[j] == a[i]` numbers compare karta hai. `Integer` objects par wahi `==` kuch aur compare karta hai, jaise abhi dekhenge.

**`Integer == Integer` ka jaal.** Ye ek Java version hai jo reference jaisa hi dikhta hai, bas array me box hain:

```java
Integer[] a = new Integer[n];
// ... a[i] = value;   (autoboxing: Integer.valueOf(value))
Arrays.sort(a);
while (j < n && a[j] == a[i]) j++;   // compares 2 boxes, not 2 numbers
```

Objects par `==` poochhta hai "kya ye same object hain?", "kya inme same number hai?" nahi. Har `a[i] = value` value ko `Integer.valueOf` se box karta hai. −128 se 127 tak ki values ke liye Java naya box nahi banata: wo ek taiyar **cache** se shared box deta hai. To 4 ki 2 readings ko same box milta hai, `==` true hai, aur code chalta hua dikhta hai. 500 ke liye har `valueOf(500)` naya box banata hai. 500 ki 2 readings 2 alag objects hain, aur `==` false hai, jabki dono me 500 hai.

Example 2 ko is code se chalao. Sort ke baad array 300, 300, 500, 500, 800, 800 hai, par 6 alag boxes me. Har block 1 item ke baad ruk jaata hai, isliye har ginti 1 hai. Pehla block, 300, best banta hai, aur program `300 2` ki jagah `300 1` print karta hai. Example 1 par, 4 aur −2 jaisi chhoti values ke saath, ye sahi jawab deta hai. Yahi is bug ko khatarnak banata hai: ye har chhota test paas karta hai jo tum haath se aazmaate ho.

> **Note:** Java ke `Integer`, `Long` aur doosre boxes par `==` references compare karta hai. Cache ki wajah se ye −128 se 127 tak sanyog se chalta hai, aur 128 se fail hota hai. Boxes ko `.equals()` se compare karo, ya pehle `int` me unbox karo, ya primitives ko `int[]` me rakho.

**Generic Java version, sahi tareeke se.** Kabhi tumhe sach me kai types ke liye 1 method chahiye, jaise `String` codes ke liye bhi. Tab use bound ke saath likho aur `.equals` lo:

```java
static <T extends Comparable<T>> T mostFrequent(T[] items) {
    Arrays.sort(items);
    T best = items[0];
    int bestCount = 0;
    for (int i = 0, j; i < items.length; i = j) {
        for (j = i; j < items.length && items[j].equals(items[i]); j++) { }
        if (j - i > bestCount) { best = items[i]; bestCount = j - i; }
    }
    return best;
}
```

`T extends Comparable<T>` kehta hai "koi bhi type jo `compareTo` se khud ko compare kar sake", jo `Arrays.sort` ko chahiye. `.equals` values compare karta hai, to `Integer` 500 `Integer` 500 ke barabar hai. Ye sahi hai, par is samasya ke liye hum phir bhi `int[]` chunte hain: type sirf 1 hai, aur primitive chhota aur tez hai.

**Python, JavaScript aur C.** Python ka `sort` aur `==` uske integers par value se kaam karte hain, isliye reference wahi walk hai, bina jaal ke. JavaScript ka apna jaal hai: `[10, 9].sort()` numbers ko **text** ki tarah sort karta hai aur `[10, 9]` deta hai, kyunki string ke roop me "10" "9" se pehle aata hai. JavaScript reference readings ko `Int32Array` me rakhta hai, jiska `sort()` numbers ko value se lagata hai. C reference `qsort` ke saath ek compare function leta hai jo `(a > b) - (a < b)` lautata hai. Wo kabhi subtract nahi karta, isliye badi positive reading me se badi negative reading ghataane par overflow nahi ho sakta.

## Code likho

Agar walk saaf hai, to code chhota hai. Pehle sanity checks:

- Kya walk se pehle list **sort** hui?
- Kya walk best ko sirf **strictly badi** ginti par badalta hai (`>`, `>=` nahi)?
- Kya `bestCount` 0 se shuru hota hai, taaki pehla block hamesha gine?
- Java me, kya readings **`int[]`** me hain, ya, agar boxed hain, to `.equals` se compare hoti hain?
- JavaScript me, kya sort numeric hai?
- Kya input tez padha jaata hai? 1 line par 10^5 numbers tak ho sakte hain. C++ reference use 1 `fread` se padhta hai, aur Java reference `Scanner` ki jagah bytes padhta hai.

[[code-tabs]]

C++ aur Java references line-by-line milte hain: sort, blocks par walk, strictly sabse lamba rakho. C++ walk ek template function me hai aur `T = int` ke saath chalta hai. Java walk `main` me hai aur `int[]` par kaam karta hai.

> **Note:** Template jo use karta hai usi se batata hai ki use `T` se kya chahiye. Hamara `mostFrequent` `<` aur `==` use karta hai aur kuch nahi. Agar wo list tum zor se bol sako, to tum jaante ho template kaun se types lega.

## Jaancho aur seekho

Chalo code ko 8 readings par chalate hain: `6 2 6 9 2 6 2 1`. Yahan 2 aur 6 dono 3 baar aate hain, isliye tie ka niyam faisla karta hai.

[[visual:top-frequency-dry-run]]

Sort ke baad list `1 2 2 2 6 6 6 9` hai. 1 ke block ki ginti 1 hai aur wo pehla best banta hai. 2 ke block ki ginti 3 hai, jo lambi hai, to 2 best banta hai. 6 ke block ki ginti bhi 3 hai, par 3 3 se zyada nahi, to 2 rehta hai. 9 ke block ki ginti 1 hai. Output `2 3` hai.

**Time complexity:** sort ke liye O(n log n), n = 10^5 ke liye lagbhag 1.7 · 10^6 comparisons, plus walk ke liye O(n).

**Space complexity:** readings ke liye O(n).

Dilchasp observations:

- **Sort ginti ko naapne me badal deta hai.** Sort ke baad ginti bas block ki lambai hai.
- **Walk ki disha aur `>` saath kaam karte hain.** Upar ki taraf `>` ke saath chalna sabse chhoti tied reading rakhta hai. Upar ki taraf `>=` ke saath sabse badi. Ek character jawab badal deta hai.
- **Boxes par Java ka `==` cache ka sanyog hai.** Ye un values par chalta hai jo log haath se aazmaate hain, aur asli data ki values par fail hota hai.

Humne kaise test kiya:

- Brute force, jo har reading ko baaki sab se ginta hai, ne har chhota test jaancha.
- Tie wale tests, kuch negative readings ke beech, `>=` update pakadte hain.
- 127 se upar aur −128 se neeche dohraati readings wale tests, jaise `127 127 128 128 128`, `Integer` par `==` pakadte hain. ±10^9 ke paas 40 dohraati readings wale bade tests bhi use pakadte hain.
- Jahan jeetne wala block sort ke baad pehla, beech wala ya aakhri hai, wo tests walk ke dono siron ko jaanchte hain. Aakhri block wahi hai jise off-by-one galti wala loop naapna bhool jaata hai.
- 10^5 readings wala test koi bhi O(n^2) ginti pakadta hai.

Aam galtiyan:

- Best ko `>=` se badalna aur sabse badi tied reading print karna.
- Java me `Integer` boxes ko `==` se compare karna.
- JavaScript me numbers ko text ki tarah sort karna.
- Har reading ko poore pass se ginna.

Is chapter ki related samasyayein: `same-number-check` (`Integer == Integer` ka jaal akela) aur `generic-pair-ranking` (apne compare rule wala ek generic type).

Interview follow-ups:

- **Agar tie sabse badi reading ko jaana ho to?** `>` rakho, par sorted list par end se shuru ki taraf chalo. Ya upar wala walk rakho aur `>=` lo: ab wahi theek wo hai jo hume chahiye.
- **Top ginti wali har reading print karo.** Ek walk se top ginti nikaalo, phir dobara chalo aur us lambai ka har block print karo. Dono walk O(n) hain.
- **Agar readings text wale product codes hon to?** C++ template `vector<string>` ke saath bina badle chalta hai. Java me `String[]` aur `.equals` lo, `==` kabhi nahi: 2 barabar strings bhi 2 alag objects ho sakti hain.
- **Agar Java me 10^7 readings hon to?** Tab primitive ka chunaav aur bhi maayne rakhta hai. 10^7 values ka `int[]` 40 MB hai. `Integer[]` 10^7 references aur lagbhag 16 bytes ke 10^7 tak box rakhta hai: lagbhag 200 MB, jo kai judges allow nahi karte. Boxes ko sort karna bhi kai guna dheema hoga.
- **Kya sort se bach sakte hain?** Haan, reading se ginti tak ke hash map se, O(n) expected time me. Hash maps is stage me baad me aate hain; yahan sort kaafi hai aur kisi extra structure ki zaroorat nahi.

**Revision card:** sort karo, blocks par chalo, strictly sabse lamba rakho (badhte kram me walk, isliye tie me chhoti reading bachti hai); O(n log n); template ko sirf `<` aur `==` chahiye; Java me `int[]` ya `.equals` lo, `Integer` par `==` kabhi nahi.

**Pehle sort karo aur barabar values line me aa jaati hain. Phir numbers compare karo, boxes nahi, aur tie par `>` ko chhoti value rakhne do.**
