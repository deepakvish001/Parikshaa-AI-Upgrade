## Samasya

**`t` test cases me se har ek me, `2n` numbers ko `n` jodon me baanto taaki jode ke andar ka sabse bada difference jitna ho sake chhota ho, aur wo sabse chhota mumkin sabse bada difference print karo.**

```
Input:
3
2
1520 1400 1540 1500
1
1650 1600
3
1700 1700 1700 1700 1700 1700

Output:
100
50
0
```

Pehli shaam me heights sort karo: `1400 1500 1520 1540`. `1400` ko `1500` ke saath jodo (difference 100) aur `1520` ko `1540` ke saath (difference 20). Sabse bada 100 hai, aur koi doosra batwaara isse behtar nahi. Doosri shaam me sirf 1 jodaa hai. Teesri me saare dancers barabar lambe hain.

## Samasya samjho

Apne shabdon me: hamare paas integers ki even ginti hai. Hume unhe jodon me baantna hai, aur har number theek ek baar use hota hai. Har jode ke liye hum uske 2 numbers ka difference dekhte hain. Saare jodon me sabse bada difference lo. Hume aisi jodi chahiye jo is sabse bade difference ko jitna ho sake chhota kare, aur hum wo value print karte hain.

Jo phrases maayne rakhte hain:

- **"har dancer theek 1 jode me hai".** Koi bahar nahi baithta, aur koi 2 jodon me nahi naachta. `2n` dancers ke saath hume hamesha theek `n` jode milte hain.
- **"saare jodon me sabse bada height difference jitna ho sake chhota".** Ye "maximum ko minimise karo" wala lakshya hai. Hume differences ke sum ki parwaah nahi, sirf sabse bure jode ki. 1 bure jode aur kai perfect jodon wala plan us plan se bura hai jisme saare jode thode se hate hue hon. Jaise, differences 0, 0 aur 90 (sabse bada 90) differences 40, 40 aur 40 (sabse bada 40) se haarte hain.
- **"sirf ye value print hoti hai, jode nahi".** Hume jodi dikhani nahi. Alag jodiyaan same value tak pahunch sakti hain, aur hum bas value print karte hain.
- **"`1 ≤ h_i ≤ 3000`" aur "`2n` ka sum zyaada se zyaada 2 · 10^5 hai".** Differences zyaada se zyaada 2999 hain, to kahin overflow nahi. Maayne `n` ki limit rakhti hai: 1 shaam me 2 · 10^5 dancers ho sakte hain.

Budget: kitni jodiyaan hain? 4 dancers ke liye 3. 6 ke liye 15, 10 ke liye 945, aur 20 ke liye pehle hi 650 million se zyaada. 2 · 10^5 dancers ke liye ye ginti soch se bahar hai. To hum jodiyaan nahi dekh sakte. Hume rule chahiye.

Ye gintiyaan kahan se aati hain? Pehla dancer baaki `2n - 1` dancers me se kisi ko bhi partner bana sakta hai. Phir abhi bhi akele pehle dancer ke paas `2n - 3` choices hain, phir `2n - 5`, aur aage. 4 dancers ke liye ye 3 · 1 = 3 hai, 6 ke liye 5 · 3 · 1 = 15, aur 10 ke liye 9 · 7 · 5 · 3 · 1 = 945. Ye product 2 ki kisi bhi power se tez badhta hai.

Ye chapter aasaan problems ko families me baantta hai. Ye 1 **sorting** problem hai: input numbers ka bina kaam ke order wala thaila hai, aur sawaal ye hai ki kaunse numbers ek doosre ke paas hain. "Ek doosre ke paas" theek wahi hai jo sorting dikhaati hai.

> **Note:** Sorting problem me pehla sawaal: agar numbers chhote se bade tak order me khade hon, to achha jawab kaisa dikhega? Bahut baar jawab sorted order ke padosi use karta hai.

## Hal tak pahuncho

**Pehla sawaal:** agar dancers chhote se lambe tak line me khade hon, to sabse chhote dancer ko kiske saath naachna chahiye?

Sabse chhote dancer ka koi na koi partner hona chahiye, aur har partner line me agle dancer jitna lamba to hai hi. To sabse chhote dancer ka sabse achha partner line me agla dancer hai. Phir yahi soch bache hue dancers par laagu hoti hai. Isse sujhaav milta hai: sort karo, aur padosiyon ko jodo `(h[0], h[1])`, `(h[2], h[3])`, aur aage. Hum ise chhote cases par haath se test karte hain.

**Example 1:** `1520 1400 1540 1500` → 100.

**Kyun ye example?** Ye pehla sample hai, aur input sorted nahi. Sorted ye `1400 1500 1520 1540` hai. 4 dancers ki sirf 3 jodiyaan hain:

| jodi | differences | sabse bada |
|---|---|---|
| (1400, 1500), (1520, 1540) | 100, 20 | 100 |
| (1400, 1520), (1500, 1540) | 120, 40 | 120 |
| (1400, 1540), (1500, 1520) | 140, 20 | 140 |

Padosiyon ko jodna 100 ke saath jeet-ta hai. Ye bhi dekho ki input order kya deta: `(1520, 1400)` aur `(1540, 1500)`, jo doosri row hai, 120. Hume pehle sort karna hai.

**Example 2:** `1 2 10 11` → 1.

**Kyun ye example?** Sorted padosi `(1, 2)` aur `(10, 11)` dete hain, dono ka difference 1. 2 aur 10 ke beech ka gap 8 hai, sorted line ka sabse bada gap, par wo 2 jodon ke **beech** hai, 1 ke andar nahi. Ye example neeche lalchaane wale galat mod me kaam aayega.

**Example 3:** `1300 1450 1450 1460 1600 1610` → 150.

**Kyun ye example?** Ye sample 2 hai, sorted. Padosi jode `(1300, 1450)`, `(1450, 1460)`, `(1600, 1610)` hain, differences 150, 10 aur 10. Jawab 150 bada lagta hai. Kya hum 1300 ko 1450 se jodne se bach sakte hain? 1300 wale dancer ko koi partner chahiye, aur har doosra dancer kam se kam 1450 hai. To 150 majboori hai. Hamare idea ki achhi jaanch: sabse bura jodaa sabse chhote dancer ki wajah se majboori hai.

**Example 4:** `10 10 10 20 20 20` → 10.

**Kyun ye example?** 10 ke 3 dancers aur 20 ke 3. Hum unhe kaise bhi jodein, 3 chhote dancers aapas me saare jode nahi ban sakte, kyunki 3 odd hai. To kam se kam 1 jodaa `(10, 20)` hai, aur jawab kam se kam 10 hai. Padosi jode `(10, 10)`, `(10, 20)`, `(20, 20)` theek 10 dete hain. Ye "odd group" wali soch hi poora proof hai, jaise hum dekhenge.

**Example 5:** `1600 1650` → 50, aur `7 7` → 0.

**Kyun ye example?** `n = 1` par sirf 1 jodi hai. Hamara rule bas wo 1 difference print kare.

Kya pehli soch, "sabse chhota dancer line me agle ko le", pehle se proof hai? Poori tarah nahi. Ye dikhati hai ki ye choice akele sabse chhote dancer ke liye sabse achhi hai. Par shaayad wo partner lena baad me kisi aur ko nuksaan pahunchaaye, aur alag choice sabse bure jode ko chhota kar de. Aisi greedy soch aksar sahi hoti hai, aur kabhi kabhi bahut galat, to hume abhi bhi poori jodi ke baare me tark chahiye.

**Guess:** heights sort karo. Jawab `h[1] - h[0]`, `h[3] - h[2]`, ..., `h[2n-1] - h[2n-2]` me sabse bada hai.

Ye saare examples par fit hai. Par is chapter me hum dekh chuke hain ki examples par fit hona proof nahi, to hum ise neeche prove karte hain. Pehle, jaal.

**Lalchaane wala galat mod.** Sort karne ke baad 3 samples dekho. Har ek me jawab **kinhi bhi** 2 padosiyon ke beech ka sabse bada gap bhi hai. To jo program sort karke saare gaps `h[i+1] - h[i]` me sabse bada print karta hai, wo saare 3 samples pass karta hai. **Lekin ye galat jawab deta hai!** `1 2 10 11` par wo 8 print karta hai, 2 aur 10 ke beech ka gap. Wo gap jodon `(1, 2)` aur `(10, 11)` ke beech hai, aur kisi jode ko use paar nahi karna. Sahi jawab 1 hai. Sirf har doosra gap jode ke andar hai. Samples ne bas har baar apna sabse bada gap jode ke andar rakh diya.

### Brute force

Har jodi try karo. Bina partner wala pehla dancer lo, har doosre dancer ko partner ki tarah try karo, aur baaki ko isi tarah solve karo. Sabse chhote sabse bade difference wali jodi rakho.

```
best(list):
    if list is empty: return 0
    first = list[0]
    answer = infinity
    for each other dancer x in list:
        rest = list without first and x
        answer = min(answer, max(|first - x|, best(rest)))
    return answer
```

Ye har jodi dekhta hai, to ye sahi hai. 10 dancers ke liye ye 945 jodiyaan hain, theek. 20 dancers ke liye 650 million se zyaada. Hum ise stress test ke liye rakhte hain, zyaada se zyaada 10 dancers par.

### Optimal

Heights aise sort karo ki `h[0] ≤ h[1] ≤ ... ≤ h[2n-1]`. `D` ko padosi differences `h[2i+1] - h[2i]` me sabse bada maano, aur maano wo kisi index `i` par milta hai, yaani `D = h[2i+1] - h[2i]`.

**Proof, part 1: padosi jodi `D` tak pahunchti hai.** Paribhasha se, har jode `(h[2j], h[2j+1])` ka difference zyaada se zyaada `D` hai, aur index `i` wale jode ka theek `D`. To is jodi ka sabse bada difference `D` hai.

**Proof, part 2: koi jodi `D` se behtar nahi.** Koi bhi jodi lo. `2i + 1` sabse chhote dancers ka group `S` dekho: `h[0], h[1], ..., h[2i]`. `S` ka size odd hai. `S` ke andar ke jode dancers ko 2 ek saath use karte hain, to wo odd group ko kabhi poora cover nahi kar sakte. To `S` ka kam se kam 1 dancer `S` ke bahar ke dancer se joda gaya hai. Wo bahar wala dancer `h[2i+1], ..., h[2n-1]` me se 1 hai, to wo kam se kam `h[2i+1]` hai. `S` wala dancer zyaada se zyaada `h[2i]` hai. To is jode ka difference kam se kam `h[2i+1] - h[2i] = D` hai. Har jodi me kam se kam `D` difference wala jodaa hai.

Chalo part 2 ko Example 1 ki table par check karte hain. Wahan `D = 100`, jo `i = 0` par milta hai, to odd group bas sabse chhota dancer hai, 1400. Table ki har row me 1400 kam se kam 1500 wale kisi se joda gaya hai, to har row me kam se kam 100 ka difference hai. Rows 2 aur 3 1400 ko 1520 aur 1540 se jodti hain, aur unke sabse bade differences, 120 aur 140, dono bade hain.

Dono parts saath me: sabse chhota mumkin sabse bada difference theek `D` hai. Example 4 is proof ka chhota roop tha: odd group 10 height ke 3 dancers the.

Dekho proof galat mod ko bhi kaise khatam karta hai. Ye kehta hai ki jawab ek gap `h[2i+1] - h[2i]` tay karta hai, padosi jode ke **andar** ka gap. Odd-group tark 2 jodon ke beech ke gap `h[2i+2] - h[2i+1]` par nahi chalta: us gap ke neeche wale group me `2i + 2` dancers hain, even ginti, aur wo aapas me jode ban sakte hain.

```
answer(h):
    sort h
    best = 0
    for i = 0, 2, 4, ..., 2n-2:
        best = max(best, h[i+1] - h[i])
    return best
```

Sorting ki keemat `O(n log n)` hai; loop `O(n)` hai.

**Galat mod 2: sabse chhota sabse lambe ke saath.** Kuch students ek alag jodi wala problem yaad rakhte hain: jodon ke **sums** barabar karne ke liye sabse chhote ko sabse bade se jodo. Yahan ye bilkul ulta hai. Sample 1 par ye `1400` ko `1540` se aur `1500` ko `1520` se jodta hai, aur 100 ki jagah 140 print karta hai. Jodi wali koi trick dobara use karne se pehle check karo ki problem sums ke baare me hai ya differences ke.

**Galat mod 3: sort nahi.** Dancers ko input order me jodna, 1 ko 2 se aur 3 ko 4 se, tabhi chalta hai jab input sanyog se sorted ho. Sample 1 nahi hai: pehla jodaa `1520` aur `1400` hoga, difference 120.

> **Note:** "Maximum ko minimise karo" wale problems ka proof aksar is shakal ka hota hai: aisa group dhoondho jo kisi ko ek gap ke paar bhejne par majboor ho, aur wo gap har plan ke liye lower limit hai. Phir aisa plan dikhao jo us limit tak pahunche.

**C++ details.** `2n` size ke `vector<int>` me padho, use `sort` karo, aur `i += 2` ke saath loop chalao. Heights zyaada se zyaada 3000 hain, to `int` kaafi hai. `ios::sync_with_stdio(false)` ke baad `cin` se padho, aur output 1 string me banao.

**Java details.** `int[]` me padho aur `Arrays.sort` use karo. Primitive arrays ke liye ye 2 · 10^5 values par fast hai. Fast byte reader aur `StringBuilder` use karo. JavaScript me dhyaan do: saadhe array ka `sort()` numbers ko text ki tarah compare karta hai, to `[1000, 200].sort()` `1000` ko pehle rakhta hai. Hamara JavaScript version `Int32Array` sort karta hai, jo value se compare karta hai.

**Python details.** Saare tokens ek saath `sys.stdin.buffer.read().split()` se padho aur har shaam ke liye `2n` tokens lo. Factor 2 bhoolna turant crash nahi karta: ye har agli shaam ko khiska deta hai, aur jawab bekaar ho jaate hain. 2 · 10^5 integers par `list.sort()` fast hai.

## Code likho

Type karne se pehle statement se checklist:

- Kya hum har shaam ke liye theek `2n` heights padhte hain, `n` nahi?
- Kya hum jodne se pehle sort karte hain?
- Kya hum sirf even `i` ke liye gaps `h[i+1] - h[i]` dekhte hain?
- Kya hum har shaam ke liye `best` ko 0 par reset karte hain?

[[code-tabs]]

Saare 5 versions sort karte hain aur jodon me 2 ek saath aage badhte hain. C version `qsort` ko aisa comparison function deta hai jo `x - y` ki jagah `(x > y) - (x < y)` return karke overflow se bachta hai, achhi aadat, chahe heights chhoti hon.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: `1520 1400 1540 1500`, `1650 1600` aur 1700 ke 6 dancers.

[[visual:pair-heights-dry-run]]

Pehli shaam ki sorted heights `1400 1500 1520 1540` hain. Jodon ke differences 100 aur 20 hain, to jawab 100 hai. Doosri shaam me 1 jodaa hai, `1600 1650`, difference 50. Teesri me har jode ka difference 0 hai.

Pehle 3 samples chalao. Wo "sabse chhota sabse lambe ke saath" aur "sort nahi" wale programs pakadte hain, par "saare gaps" wala program nahi. To hum haath ke tests jodte hain:

- `1 2 10 11` → 1. Sabse bada gap jodon ke beech hai.
- `5 1 6 2` → 1. Unsorted input: sorted ye `1 2 5 6` hai.
- `10 10 10 20 20 20` → 10. Odd group 1 paar karne wala jodaa majboor karta hai.
- `1000 1001 1001 2000` → 999. 1 door ka dancer bada jodaa majboor karta hai, aur koi jodi isse nahi bachti.
- `7 7` → 0, aur `9 2` → 7. `n = 1`.

Phir stress test: bahut saari chhoti shaamon par brute force vs hamara solution, heights 1 se 20 tak, taaki barabar heights aur bade gaps dono dikhein.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamare liye saare 300 rounds match hue. "Saare gaps" wala program round 1 me fail hota hai. Chhote random test ka sabse bada gap bahut baar 2 jodon ke beech hota hai, isi liye use chhupaane ke liye samples dhyaan se chunne pade.

Bade tests ke liye hum ek generator mode bhi use karte hain jo ek doosre se door kase hue jode banata hai, jaise 1 ke paas 2 dancers, 1000 ke paas 2 dancers aur 2000 ke paas 2 dancers. Wahan jodon ke beech ka har gap jode ke andar ke har gap se bahut bada hai, to galat gaps dekhne wala program kismat se sahi nahi ho sakta.

Time ke liye sabse badi shaam maayne rakhti hai: 2 · 10^5 heights. Unhe sort karne me C++ solution ko lagbhag 0.02 seconds lagte hain aur Python solution ko lagbhag 0.1 seconds.

> **Note:** Jab tum "sort ke baad padosiyon ko jodo" guess karo, wo gaps check karo jo tum use **nahi** kar rahe. Agar tumhara program unhe dekhta hai, to wo alag sawaal ka jawab de raha hai.

**Time complexity:** har shaam par sort ke liye O(n log n), plus loop ke liye O(n).

**Space complexity:** heights ke liye O(n).

Dilchasp baatein:

- **Sorting "paas" ko "bagal me" bana deti hai.** Sort hone ke baad sabse chhote dancer ka sabse achha partner agla hai, aur aage bhi aise hi.
- **Odd groups paar karna majboor karte hain.** `2i + 1` sabse chhote dancers aapas me saare jode nahi ban sakte, to 1 jodaa unke baad wala gap paar karta hai. Isse lower limit milti hai jis tak padosi jodi pahunchti hai.
- **Jawab theek tab 0 hai jab har height even baar aaye.** Tab har jode me sorted padosi barabar hain; warna kisi jode ko 2 alag heights jodni padti hain.
- **Sirf aadhe gaps ginte hain.** Gaps `h[2i+1] - h[2i]` jodon ke andar hain; gaps `h[2i+2] - h[2i+1]` jodon ke beech hain aur kabhi maayne nahi rakhte.

Aam galtiyan:

- Saare padosi gaps me sabse bada lena.
- Sabse chhote ko sabse lambe se jodna.
- Sort karna bhoolna, ya JavaScript me numbers ko text ki tarah sort karna.
- `2n` ki jagah `n` heights padhna.

Is chapter ke related problems: `min-max-gap-fix` (ek aur min/max sawaal jiska jawab sorting deti hai) aur `parity-swap-sort` (bubble sort wala proof ki sirf allowed swaps chahiye).

Interview follow-ups:

- **Agar differences ka sum minimise karna ho?** Wahi padosi jodi sabse achhi hai. Proof idea: agar 2 jode overlap karein, jaise `(a, c)` aur `(b, d)`, ya `(a, d)` aur `(b, c)`, `a ≤ b ≤ c ≤ d` ke saath, to partners badal kar `(a, b)` aur `(c, d)` karna sum kabhi nahi badhaata. Jab tak koi jode overlap na karein, dohraao.
- **Agar `2n + 1` dancers hon aur theek 1 bahar baithe?** Sort karo, aur har dancer ko bahar baithne wala 1 maan kar try karo; baaki padosiyon ki tarah jode jaate hain. Har prefix aur har suffix ka sabse bada jodaa difference pehle se nikaal lo, to har try ki keemat `O(1)` hai, aur poori search sort ke baad `O(n)` hai.
- **Agar jode bhi print karne hon?** Sorted heights 2 ek saath print karo. Agar asli indices chahiye, to saadhi heights ki jagah `(height, index)` jode sort karo.

**Pehle sort karo, padosiyon ko jodo, aur sirf jodon ke andar ke gaps dekho: sabse chhote dancers ka ek odd group prove karta hai ki koi jodi isse behtar nahi kar sakti.**
