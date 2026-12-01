## Samasya

**`n` bachche diye hain jinme se har ek ko kam se kam `h[i]` gram ka laddoo chahiye, aur `s[j]` gram ke `m` laddoo; har bachche ko zyada se zyada 1 laddoo milta hai aur har laddoo zyada se zyada 1 bachche ko jaata hai. Zyada se zyada kitne bachchon ko kaafi bhaari laddoo mil sakta hai, wo print karo.**

```
Input:
5 6
3 1 4 2 6
5 2 1 3 2 5

Output:
4
```

Sort karne par bachchon ko `1 2 3 4 6` chahiye aur laddoo `1 2 2 3 5 5` ke hain. Do `1 → 1`, `2 → 2`, `3 → 3` aur `5 → 4`. 2 ka doosra laddoo 3 wale bachche ke liye halka hai, aur aakhri 5 6 wale bachche ke liye halka hai. To 4 bachche khush hain, aur koi bhi plan saare 5 ko khush nahi kar sakta, kyunki koi laddoo 6 gram ya usse bhaari nahi.

## Samasya samjho

Turant code par mat koodo. Ye ek **matching** problem hai: hum bachchon ko laddoon se jodte hain, aur har jode ko ek rule maanna hai. Matching problems aam taur par bahut mushkil ho sakte hain, to pehla kaam ye dekhna hai ki ise aasan kya banata hai.

- **Joda tab allowed hai jab `s[j] ≥ h[i]`.** Laddoo ka wazan bachche ki bhookh **kam se kam** jitna hona chahiye. Barabar kaafi hai. Ye "kam se kam" zaroori hai.
- **Har bachcha zyada se zyada 1, har laddoo zyada se zyada 1.** Kisi ko 2 laddoo nahi milte, aur laddoo toda nahi jaata.
- **Hum khush bachche ginte hain.** Gram nahi, bache laddoo nahi. Jis bachche ko kuch nahi milta, ya jise halka laddoo milta, wo bas gina nahi jaata.

Ise aasan banata hai rule ka aakaar. Agar koi laddoo kisi bachche ke liye kaafi bhaari hai, to wo har **kam** bhookhe bachche ke liye bhi kaafi bhaari hai. Aur agar koi bachcha kisi laddoo se khush hai, to wo har **bhaari** laddoo se bhi khush hai. Dono lists 1 number line par rakhi ja sakti hain, aur "allowed" ka matlab bas hai "laddoo bachche ke baayein nahi hai". Sorting theek yahin madad karti hai.

**Ek tasveer jo madad karti hai.** Gram ki 1 number line banao. Har bachche ke liye uski bhookh par ek gola lagao, aur har laddoo ke liye uske wazan par ek chaukor. Bachcha laddoo theek tab kha sakta hai jab chaukor gole par ho ya uske daayein. Ab sawaal hai: kitne golon ko unke daayein ke chaukoron se joda ja sakta hai, har chaukor ek baar? Aise dekhne par, bahut baayein ka chaukor lagbhag bekaar hai, aur bahut daayein ka gola serve karna mushkil hai. Line par baayein se daayein chalna, aur har chaukor ko uske peeche ke sabse baayein khaali gole se jodna, svaabhaavik lagta hai. Is editorial ka baaki hissa dikhata hai ki ye ehsaas sahi hai.

> **Note:** Interview me sabse pehle poochho "kya theek bhookh jitna laddoo kaafi hai?". `>=` aur `>` kai inputs par alag jawab dete hain, aur sirf statement hi iska faisla karta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, h[1..n], s[1..m] -> sort both -> walk them together once -> print 1 number
```

### Input ke sawaal

- Kitne bachche? **1 se 2 · 10^5 tak.**
- Kitne laddoo? **1 se 2 · 10^5 tak.** Laddoon se zyada bachche ho sakte hain, ya bachchon se zyada laddoo.
- Numbers kitne bade? **1 se 10^9 gram tak,** bhookh aur wazan dono. Kabhi 0 nahi.
- Kya values repeat ho sakti hain? **Haan.** Kai bachchon ki same bhookh ho sakti hai, aur kai laddoon ka same wazan.
- Kya lists sorted hain? **Nahi.** Koi bhi order.

### Output ke sawaal

- Kya print karna hai? **1 number, khush bachchon ki sabse badi ginti.**
- Agar koi laddoo kisi ke liye kaafi bhaari na ho? **0 print karo.**
- Ye kitna bada ho sakta hai? **Zyada se zyada `min(n, m)`,** yaani zyada se zyada `2 · 10^5`. Jawab ke liye `int` theek hai. Values khud `10^9` tak hain, jo bhi `int` me aata hai; phir bhi hum unhe C++ aur Java me 64-bit me padhte hain taaki baad ka koi badlaav, jaise 2 wazan jodna, overflow na kar sake.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch haath se hal karte hain.

**Example 1:** Sample 1, bachche `3 1 4 2 6`, laddoo `5 2 1 3 2 5` → `4`.

**Kyun ye example?** Isme ek laddoo hai jo agle bachche ke liye halka hai (doosra 2), ek bachcha jise koi laddoo nahi khila sakta (6 wala bachcha), aur exact match (`2 → 2`, `3 → 3`). Jawab `n` aur `m` dono se kam hai.

**Example 2:** bachche `2 3 4`, laddoo `1 1 3 4` → `2`.

**Kyun ye example?** 2 sabse halke laddoo sabke liye bekaar hain. Jo plan sort ke baad "1st bachcha 1st laddoo ke saath, 2nd 2nd ke saath" jodta hai wo `2` ko `1` se aur `3` ko `1` se jodta hai, aur 0 paata hai. Sahi plan bekaar laddoon ko chhod deta hai.

**Example 3:** bachche `1 2 100`, laddoo `5 5 5` → `2`.

**Kyun ye example?** Sabse bhookhe bachche ko bilkul nahi khilaya ja sakta. Jo plan sabse bhookhe bachche se shuru karta hai aur fail hone par haar maan leta hai wo 0 print karta hai. Sahi plan us bachche ko nazarandaaz karta hai aur baaki 2 ko khilaata hai.

**Example 4:** bachche `4 5 6`, laddoo `4 5 6` → `3`.

**Kyun ye example?** Har laddoo theek 1 bachche ki bhookh jitna hai. `>` ke saath kisi ko nahi khilaya jaata. `>=` ke saath sabko. Ye "kam se kam" ka sabse saaf test hai.

Chalo shuru se shuru karte hain aur Example 1 haath se, dheere dheere, karte hain. 1 gram ka laddoo kise milna chahiye? Sirf us bachche ko jise zyada se zyada 1 gram chahiye: 1 wala bachcha. Theek, wo use kha leta hai.

Ab 2 ke laddoo. 2 ka laddoo 2 wale bachche ko khila sakta hai aur intezaar kar rahe kisi aur ko nahi: 3, 4 aur 6 wale bachchon ko zyada chahiye. To pehla 2 2 wale bachche ko jaata hai. Doosra 2 intezaar kar rahe kisi ko nahi khila sakta, kyunki bache hue sabse kam bhookhe bachche ko 3 chahiye. Use alag rakha jaata hai.

3 ka laddoo sirf 3 wale bachche ko khila sakta hai (4 wale aur 6 wale bachche ko zyada chahiye). Wo wahan jaata hai. 5 ka pehla laddoo 4 wale bachche ko khila sakta hai, par 6 wale ko nahi, jise 6 chahiye. Wo 4 wale bachche ko jaata hai. 5 ka aakhri laddoo 6 se halka hai, jo intezaar kar rahi akeli bhookh hai. Alag rakho.

4 bachche khush hain. Dekho humne har baar kya kiya. Humne **bache hue sabse halke laddoo** ko dekha, use **intezaar kar rahe sabse kam bhookhe bachche** se milaaya, aur ya to us bachche ko khilaaya ya laddoo ko bahar kiya.

Observations:

- **Sort ke baad, sabse halka abhi bhi kaam ka laddoo intezaar kar rahe sabse kam bhookhe bachche ko jaana chahiye.** Use kisi zyada bhookhe bachche ko dena, agar allowed ho, sirf us zyada bhookhe bachche ke liye bhaari laddoo bachaane ka mauka barbaad karta hai.
- **Agar sabse halka laddoo sabse kam bhookhe bachche ke liye halka hai, to wo intezaar kar rahe har bachche ke liye halka hai.** Unme se sabko kam se kam utna chahiye. To wo laddoo hamesha ke liye bahar kiya ja sakta hai.
- **Agar sabse kam bhookhe bachche ko sabse bhaari laddoo nahi khila sakta, to zyada bhookhe ko bhi nahi.** Wahi tark doosre sire se bhi kaam karta hai.
- **Khilaaye gaye bachche sorted bachchon ka ek prefix banate hain.** Agar koi bhi `k` bachche khilaaye ja sakte hain, to `k` sabse kam bhookhe bhi khilaaye ja sakte hain: ek zyada bhookhe khilaaye gaye bachche ko ek kam bhookhe na khilaaye gaye bachche se badlo, aur laddoo phir bhi fit hota hai.

Ye 4 vaakya is chapter ka poora greedy idea hain: **sort karo, phir chhote ko chhote se jodo.**

**Pehle ek galat raasta.** "Sort ke baad bas order me jodo: bachcha 1 laddoo 1 ke saath, bachcha 2 laddoo 2 ke saath, aur jo jode fit hon unhe gino." Example 2 par sorted lists hain bachche `2 3 4` aur laddoo `1 1 3 4`. Jode hain `(2, 1)`, `(3, 1)`, `(4, 3)`: koi fit nahi hota, aur program 0 print karta hai. **Lekin ye galat jawab hai!** Jawab 2 hai: 3 ka laddoo 2 wale bachche ko khilaata hai aur 4 ka laddoo 3 wale bachche ko. **Seekh: sorting cheezon ko line me lagaati hai, par jodne wale ko phir bhi chhodna aana chahiye. Bekaar laddoo kisi bachche ki baari nahi kha sakta.**

**Doosra galat raasta.** "Upar se shuru karo: sabse bhaari laddoo sabse bhookhe bachche ko, phir agla bhaari agle bhookhe ko. Jab laddoo halka ho to ruk jaao." Example 3 par sabse bhookhe bachche ko 100 chahiye aur sabse bhaari laddoo 5 hai. Program turant ruk jaata hai aur 0 print karta hai. **Lekin ye galat jawab hai!** Jawab 2 hai. 100 wale bachche ko koi laddoo nahi khila sakta, to hume **us bachche ko chhodna** chahiye aur sabse bhaari laddoo agle sabse bhookhe bachche par aazmaana chahiye. **Seekh: jab 2 sorted lists par chalo, har comparison ko kam se kam 1 pointer aage badhana chahiye, aur tumhe sochna hai kaunsa. "Ruk jaao" lagbhag kabhi sahi chaal nahi hai.**

**Teesra galat raasta.** Koi `s[j] > h[fed]` likhta hai. Example 4 par har laddoo 1 bhookh ke barabar hai, to kuch paas nahi hota, aur program 0 print karta hai. **Lekin ye galat jawab hai!** **Seekh: comparison seedha statement se copy karo, "kam se kam" ka matlab `>=` hai, aur ek test rakho jisme har kaam ka joda exact match ho.**

**Recap.** 3 galat raaste, 3 seekh: jodne wale ko chhodna aana chahiye, fail hua comparison sahi pointer aage badhaye aur walk kabhi na roke, aur "kam se kam" `>=` hai. Inhe apne thaile me rakho; ye lagbhag har "2 sorted lists jodo" problem me wapas aate hain.

### Brute force

Seedha tareeka har bachche ko, sabse kam bhookhe se, sabse halka abhi tak na diya gaya laddoo deta hai jo kaafi bhaari ho. Use dhoondhne ke liye har baar sorted laddoon ko shuru se scan karo.

```
sort h, sort s
used = all false
fed = 0
for each child i, least hungry first:
    for j = 0 .. m - 1:
        if not used[j] and s[j] >= h[i]:
            used[j] = true
            fed = fed + 1
            stop the scan
print fed
```

Ye sahi hai: ye "sabse halka kaam ka laddoo sabse kam bhookhe bachche ko" rule ko theek follow karta hai. Hamara checker (`brute.py`) ek alag idea use karta hai, taaki hum khud ko dhokha na dein: aakhri observation se, `k` bachche theek tab khilaaye ja sakte hain jab `k` sabse kam bhookhe bachche, `k` sabse bhaari laddoon se order me jode jaane par, sab fit hon, to wo upar se har `k` aazmaata hai.

Scan kitna dheema hai? Har bachcha `m` tak laddoo scan kar sakta hai, jinme se kai pehle hi use ho chuke ya halke hain. `n = m = 2 · 10^5` ke saath ye `4 · 10^10` tak checks hain, hamare sabse bade tests par lagbhag `2 · 10^10`. C++ version 1 second ki limit ke saamne 10 seconds se zyada chalta hai.

Barbaadi kahan hai? Har scan laddoo 0 se dobara shuru hota hai, aur har baar wahi use hue aur bekaar laddoon ke paar chalta hai. Par jin laddoon ke paar scan jaata hai wo kabhi dobara kaam ke nahi: use hua laddoo ja chuka hai, aur is bachche ke liye halka laddoo iske baad ke har zyada bhookhe bachche ke liye halka hai. To scan ko kabhi peeche jaane ki zaroorat nahi. Wo **wahin se aage badh sakta hai jahan pichhla ruka tha**.

### Optimal

Scan ko ek akele walk me badlo.

**Step 1: dono lists sort karo.**

**Step 2: laddoon par sabse halke se chalo, bachchon par 1 pointer `fed` ke saath.** `fed` ab tak khilaaye gaye bachchon ko ginta hai, aur `h[fed]` intezaar kar raha sabse kam bhookha bachcha hai.

```
sort h, sort s
fed = 0
for j = 0 .. m - 1:
    if fed < n and s[j] >= h[fed]:
        fed = fed + 1          # this laddoo feeds child h[fed]
    else:
        skip s[j]              # too light for everyone still waiting
print fed
```

Har laddoo ek baar dekha jaata hai, aur bachche ka pointer sirf aage badhta hai. Chalo Example 1 ko table me rakhte hain. Sorted bachche `1 2 3 4 6`, sorted laddoo `1 2 2 3 5 5`.

| j | s[j] | intezaar karta bachcha h[fed] | s[j] >= h[fed]? | baad me fed |
|---|---|---|---|---|
| 0 | 1 | 1 | haan, khilao | 1 |
| 1 | 2 | 2 | haan, khilao | 2 |
| 2 | 2 | 3 | nahi, alag rakho | 2 |
| 3 | 3 | 3 | haan, khilao | 3 |
| 4 | 5 | 4 | haan, khilao | 4 |
| 5 | 5 | 6 | nahi, alag rakho | 4 |

Jawab 4 hai, jaisa haath se aaya. Jab `fed = n` ho jaaye, har bachcha khush hai, aur baaki laddoo sab "else" wali branch me girte hain; hum loop wahin rok bhi sakte the.

**C++.**

```cpp
sort(h.begin(), h.end());
sort(s.begin(), s.end());
int fed = 0;
for (int j = 0; j < m; j++) {
    if (fed < n && s[j] >= h[fed]) {
        fed++;
    }
}
cout << fed << '\n';
```

Check `fed < n` pehle aata hai, to `h[fed]` kabhi ant ke paar nahi padha jaata. C++ me `h[n]` padhna undefined behaviour hai: ye tumhari machine par "chal" sakta hai aur judge par fail ho sakta hai.

**Java.**

```java
Arrays.sort(h);
Arrays.sort(s);
int fed = 0;
for (int j = 0; j < m; j++) {
    if (fed < n && s[j] >= h[fed]) {
        fed++;
    }
}
System.out.println(fed);
```

`h` aur `s` `long[]` hain, primitives par `Arrays.sort` se sorted. Java me bhi `fed < n && ...` ka order maayne rakhta hai: `h[n]` `ArrayIndexOutOfBoundsException` phenkta.

**Ye sahi kyun hai?** Greedy proofs ka classic auzaar hai **exchange argument**: koi bhi best plan lo aur use kadam dar kadam, bina bura kiye, greedy ke plan me badlo.

Sabse halke laddoo `s[0]` ko dekho. Case 1: ye `h[0]`, sabse chhoti bhookh, se halka hai. Tab koi bachcha ise kisi bhi plan me use nahi kar sakta, to ise phenk dene se kuch nahi khota. Case 2: `s[0] ≥ h[0]`. Ek best plan lo. Agar bachcha `h[0]` bhookha hai aur `s[0]` unused hai, to `s[0]` `h[0]` ko dene se plan bada ho jaata, to best plan aisa nahi dikh sakta. Agar `h[0]` koi aur laddoo `s[x]` khaata hai aur `s[0]` unused hai, to badlo: `h[0]` uski jagah `s[0]` khaata hai, jo allowed hai, aur ginti same rehti hai. Agar `s[0]` kisi aur bachche `h[y]` ko jaata hai aur `h[0]` bhookha hai, to `s[0]` ko `h[0]` ke paas le jaao: abhi bhi allowed, kyunki `h[0] ≤ h[y] ≤ s[0]`, same ginti. Agar `s[0]` `h[y]` ko jaata hai aur `h[0]` `s[x]` khaata hai, to 2 laddoo badlo: `h[0]` `s[0]` khaata hai (theek, `s[0] ≥ h[0]`), aur `h[y]` `s[x]` khaata hai, jo theek hai kyunki `s[x] ≥ s[0] ≥ h[y]`. Har case me hume ek best plan milta hai jisme `h[0]` `s[0]` khaata hai, theek greedy ki pehli chaal. Dono ko hatao, aur wahi tark chhote problem par lagta hai. Induction se, greedy ki ginti sabse achhi mumkin hai.

**Wahi greedy, doosre sire se.** Tum sabse bhookhe bachche se neeche ki taraf bhi chal sakte ho: bache hue sabse bhaari laddoo ko bache hue sabse bhookhe bachche se milao; fit ho to khilao aur dono aage badhao; na ho to **bachche ko chhodo** (koi laddoo use nahi khila sakta) aur sirf bachche ka pointer aage badhao. Ye same ginti deta hai. Ye hamara doosra galat raasta hai jisme "ruko" ki jagah "chhodo" hai, aur ye dikhata hai ki wahan bug pointer ki chaal me tha, disha me nahi.

Chalo ise Example 3 par chalaate hain, bachche `1 2 100` aur laddoo `5 5 5`, sabse bhookhe se:

- Bachcha 100, sabse bhaari laddoo 5: `5 < 100`, to is bachche ko koi nahi khila sakta. Bachche ko chhodo.
- Bachcha 2, laddoo 5: `5 ≥ 2`, khilao. Dono pointers aage badhte hain.
- Bachcha 1, laddoo 5: `5 ≥ 1`, khilao.

Ginti 2 hai, sahi jawab. Toota hua version pehli line par ruk gaya tha.

**Bachcha-pehle wala loop bhi chalta hai.** Kai log walk ko bachchon ko bahar rakh kar likhte hain: har bachche ke liye sabse kam bhookhe se, laddoo pointer ko har halke laddoo ke paar le jaao, aur agar koi laddoo bacha ho to bachcha use kha leta hai. Ye alag dikhta hai, par comparisons wahi hain: chhoda gaya laddoo is bachche ke liye halka hai aur isliye baad ke sabke liye, aur jis bachche ko koi laddoo nahi milta uska matlab laddoo khatam ho gaye, to baad ka har bachcha bhi bhookha hai. Jo roop tumhe behtar padhta ho wo use karo; sort ke baad dono O(n + m) hain.

**Counting sort par ek baat.** Is problem ke kai asli versions me wazan chhote hote hain, maano 1000 tak ke poore gram. Tab counting sort har list ko O(n + range) me sort karta hai, aur walk nahi badalta. Hamari values `10^9` tak jaati hain, to hum library sort use karte hain. Walk ko kabhi farak nahi pada ki lists kaise sort hui.

**Complexity ke dabbe.** Brute force O(n · m) hai. Sorting O(n log n + m log m) leti hai, aur uske baad walk O(n + m) hai, har laddoo ka 1 step. Hum har value ko kam se kam ek baar dekhne se nahi bach sakte, aur bina sort ke hume pata nahi hota ki sabse kam bhookha bachcha kaun hai, to aam values ke liye isse achha nahi ho sakta.

## Code likho

Agar table saaf hai, to code kuch hi lines ka hai. Pehle sanity checks:

- Kya dono lists chhote se bade tak sorted hain?
- Kya comparison `s[j] >= h[fed]` hai, `>=` ke saath?
- Kya `h[fed]` padhne se pehle `fed < n` check hota hai?
- Kya halka laddoo sirf laddoo pointer aage badhata hai, kabhi bachche ka pointer nahi?
- Kya jawab `fed` hai, dekhe gaye laddoon ki ginti nahi?
- Kya input tez padha jaata hai? Sabse bade tests me 400000 numbers hain.

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` bachche aur `2 · 10^5` laddoo hain, lagbhag 800 KB input. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class. Output 1 number hai.

**Brute force ke saath test karo.** 8 tak bachchon aur 8 tak laddoon wala stress loop, values 1 se 6 tak, saare 3 galat raaste kuch hi tests me pakad leta hai: chhoti ranges bahut se exact matches deti hain (`>` pakadta hai), bekaar halke laddoo (order wala joda pakadta hai) aur aise bachche jinhe koi nahi khila sakta ("ruko" pakadta hai). Kyunki yahan brute force alag idea use karta hai (har `k` aazmao), usse sahmat hona asli saboot hai, wahi code do baar nahi.

[[code-tabs]]

C++ aur Java code line dar line milte hain: padho, dono sort karo, 2 pointers se chalo, `fed` print karo. Python version wahi walk hai; variable `left` alag rakhe gaye laddoon ko ginta hai, sirf isliye ki dry run unhe dikha sake. C version `qsort` ko aise comparator ke saath use karta hai jo `(x > y) - (x < y)` lautata hai. JavaScript me `Float64Array.sort()` number value se sort karta hai, saade array ke `sort()` ke ulat, jo numbers ko strings ki tarah compare karke 10 ko 9 se pehle rakh deta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki laddoo pointer ek ek step aage badhta hai, aur bachche ka pointer sirf tab jab laddoo khaaya jaaye.

[[visual:laddoo-pointers-dry-run]]

Laddoo 1 aur 2 1 aur 2 wale bachchon ko khilaate hain, doosra 2 alag rakha jaata hai, 3 aur pehla 5 3 aur 4 wale bachchon ko khilaate hain, aur aakhri 5 alag rakha jaata hai kyunki 6 wale bachche ko zyada chahiye. 4 bachche khilaaye jaate hain.

**Time complexity:** 2 sorts ke liye O(n log n + m log m) aur walk ke liye O(n + m), to kul O(n log n + m log m). `n = m = 2 · 10^5` ke liye ye kuch million steps hain, shuru se scan ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** 2 arrays ke liye O(n + m). Walk 2 counters use karta hai.

Dilchasp observations:

- **Sorting ne ek matching problem ko walk bana diya.** Bina sort ke "is laddoo ke liye kaunsa bachcha" ek khoj hai; sort ke baad ye hamesha intezaar kar raha sabse kam bhookha bachcha hai.
- **Har comparison kuch na kuch hamesha ke liye hata deta hai.** Ya to bachcha khilaaya jaata hai aur chala jaata hai, ya laddoo bekaar hai aur chala jaata hai. Isiliye 1 pass kaafi hai.
- **Chhote ke saath chhota.** Sabse halka kaam ka laddoo sabse kam zaroorat wale bachche ko jaata hai. Bhaari laddoo bhookhe bachchon ke liye bachaana hi poori strategy hai.
- **Khilaaye gaye bachche hamesha sabse kam bhookhe hote hain.** Har achha plan aisa rearrange ho sakta hai; isi se brute force har `k` ke liye sirf 1 candidate aazmaata hai.
- **Pointer ki chaalein sahi hon to dono dishaayein kaam karti hain.** Sabse halka pehle laddoo chhodta hai; sabse bhookha pehle bachche chhodta hai.

**Agar lists pehle se sorted aati to?** Tab sorts gaayab ho jaate aur poora hal O(n + m) hota. Interview me ye kehna achha hai: yahan mehenga hissa sorting hai, greedy nahi. Agar data order me aaye, jaise tray se sabse halke se sabse bhaari tak utarte laddoo, to walk input padhte padhte bhi chal sakta hai, bina laddoon ke kisi array ke.

Humne kaise test kiya:

- Brute force (har `k` aazmao) ne saare chhote tests check kiye.
- Bhookh ke barabar laddoo, jisme exact matches ki poori list bhi hai, `>` ko pakadte hain.
- Shuru me bahut se 1 gram ke laddoo bachcha `i` ko laddoo `i` dene ko pakadte hain.
- `10^9` bhookh wale bachche jabki har laddoo halka hai, pehle na khilaaye ja sakne wale bachche par rukne ko pakadte hain.
- Laddoon se zyada bachche, bachchon se zyada laddoo, aur dono ka 1, dono pointers ke siron ko check karte hain.
- Dono ke `2 · 10^5`, bahut se bekaar laddoon ke saath, har bachche ke liye shuru se scan karne ko pakadte hain.

Aam galtiyan:

- `>=` ki jagah `>`.
- Sort ke baad bachcha `i` ko laddoo `i` se jodna.
- Comparison fail hone par chhodne ki jagah ruk jaana.
- Laddoo halka hone par dono pointers aage badhana, jo aise bachche ko chhod deta hai jise abhi bhi khilaaya ja sakta tha.
- `fed < n` check karne se pehle `h[fed]` padhna.

Is chapter ke related problems: `unique-jersey-increments` (sort, phir har element abhi bhi allowed sabse chhoti value leta hai), `equal-weight-cart-pairs` (sort, phir sabse chhote ko sabse bade se jodo) aur `strongest-triangle-frame` (sort, phir sirf padosi best partners ho sakte hain).

Interview follow-ups:

- **Agar print karna ho ki kise kaunsa laddoo mila?** Saadi values ki jagah `(hunger, child index)` aur `(weight, laddoo index)` pairs sort karo, waise hi chalo, aur har khilaane par indexes ka joda record karo.
- **Agar bachcha 2 tak laddoo kha sake jinka jod kaafi ho?** Ab laddoo judte hain, aur problem bahut mushkil hai; seedha greedy ab kaam nahi karta. Tareeka chunne se pehle limits ke baare me poochho.
- **Agar zyada bhaari laddoo bhi bura ho, to har bachcha range `[lo, hi]` me wazan leta hai?** Bachchon ko `hi` se sort karo, aur har ek ko kam se kam `lo` wazan wala sabse halka laddoo do, agar wo laddoo zyada se zyada `hi` bhi hai, laddoon ke sorted multiset ke saath. Ye usi greedy ka interval version hai.
- **Agar har bachche ko khilaana zaroori ho, aur pandal kisi bhi wazan ke extra laddoo khareed sake?** Greedy jin bachchon ko bhookha chhodta hai unme se har ek ke liye 1 laddoo khareedo: `n - fed` laddoo. Isse kam namumkin hai, kyunki `fed` pehle hi sabse zyada bachche hain jinhe maujooda laddoo khila sakte hain.
- **Agar wazan chhote poore numbers hon?** Dono lists ke liye counting sort use karo: kul O(n + m + range).

**Revision card:** dono sort karo; har laddoo ke liye sabse halke se, agar `s[j] >= h[fed]` to bachcha `fed` khilao aur `fed` aage badhao, warna laddoo alag rakho; jawab `fed`; pehle `fed < n` check karo; O(n log n + m log m).

**Jab "kam se kam" rule ke saath 2 lists jodo, dono sort karo aur jo sabse chhoti cheez kaam kare use intezaar kar rahi sabse chhoti zaroorat ko do.**
