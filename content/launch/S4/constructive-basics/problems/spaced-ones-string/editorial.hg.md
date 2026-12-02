## Samasya

**Har test me tumhe ek line me `n` parking slots aur `k` scooters milte hain. `n` characters ki ek row print karo, scooter wale slot ke liye `1` aur khaali slot ke liye `0`, jisme theek `k` scooters hon aur koi 2 scooters padosi slots me na hon. Agar ye impossible hai to `-1` print karo.**

```
Input:
3
5 3
4 3
6 2

Output:
10101
-1
101000
```

5 slots me 3 scooters `10101` ki tarah aate hain: slots 1, 3 aur 5, har 2 ke beech ek khaali slot. 4 slots me 3 scooters kabhi nahi aate, to `-1`. 6 slots me 2 scooters slots 1 aur 3 me ja sakte hain, aur baaki khaali rehta hai.

Checker tumhari row test karta hai, to **koi bhi valid row accept hoti hai**. Teesre test ke liye `010010` bhi theek hoti.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki row kaisi dikhni chahiye.

Ek test ka output `n` length ki string `r` hai. Use 3 test paas karne hain:

- **Sirf `0` aur `1`:** har character ek slot hai, khaali ya bhara.
- **Theek `k` ones:** saare `k` scooters park hain, na zyada na kam.
- **Kahin bhi `11` nahi:** har `i` ke liye `r[i]` aur `r[i + 1]` dono `1` nahi hain.

String ek akela token hai jiske andar koi space nahi. 5 slots ki row `10101` ki tarah print hoti hai, `1 0 1 0 1` ki tarah nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k -> if k scooters cannot fit: print -1 -> else build a row by a fixed rule -> print it
```

> **Note:** "Koi bhi valid jawab print karo" wali problems me sample ek valid jawab ka udaharan hai. Judge tumhari row ko usse nahi milaata. Teesre test ke liye `101000`, `100100`, `010100` aur `000101` sab sahi hain; maayne upar ke 3 niyam rakhte hain.

### Input ke baare me sawaal

- Kitne tests? **10^4 tak.**
- Row kitni lambi? **1 se 2 · 10^5 slots,** aur saari rows milkar zyada se zyada 5 · 10^5 slots.
- Kitne scooters? **0 se `n` tak.** `k = 0` allowed hai: row poori khaali hai.

### Output ke baare me sawaal

- Kya jawab unique hai? **Nahi,** kuch cases ko chhodkar, jaise `k = 0` (saare zeros) ya `n = 5, k = 3` (sirf `10101`).
- `-1` ke liye kya print hota hai? **2 characters `-1` apni line par.**
- `-1` kab? **Jab `k` `n` slots ke liye bahut bada ho.** Hume theek seema dhoondhni hai.

Ab kaam samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chhoti rows haath se shuru karo aur poochho: **zyada se zyada kitne scooters aate hain?**

**Example 1:** `n = 1, 2, 3, 4`.

**Kyun ye example?** Pehle kuch size seema dikhate hain. 1 slot me 1 scooter aata hai: `1`. 2 slots me bhi sirf 1, kyunki `11` allowed nahi: `10`. 3 slots me 2 aate hain: `101`. 4 slots me bhi sirf 2: `1010` ya `1001` ya `0101`. Sabse badi ginti 1, 1, 2, 2 hai. Yaani `(n + 1) / 2`, neeche round kiya hua.

**Example 2:** `n = 5, k = 3`.

**Kyun ye example?** Ye odd row ka tang case hai. 3 scooters ko unke beech 2 gaps chahiye, to kam se kam `3 + 2 = 5` slots. 5 slots theek kaafi hain, aur akeli row `10101` hai: dono siron par scooter. Ye example "zyada se zyada `n / 2` scooters" wale andaaze ko khatam karta hai, jo yahan 2 deta hai.

**Example 3:** `n = 4, k = 3`.

**Kyun ye example?** Ye `k` ke `n` se chhote hote hue pehla impossible case hai. 3 scooters ko 5 slots chahiye, aur sirf 4 hain. To jawab `-1` hai.

Ab general niyam. `k` scooters ek row me rakho, koi 2 bagal bagal nahi. Ek ke baad ek aane wale har 2 scooters ke beech kam se kam 1 khaali slot hai. Aise `k - 1` jode hain, to row ko kam se kam `k` scooter slots aur `k - 1` khaali slots chahiye: **`k ≥ 1` ke liye `2k - 1` slots**. To `k` scooters tabhi aate hain jab `2k - 1 ≤ n`, yaani `k ≤ (n + 1) / 2`. Poore numbers me ye `k ≤ ⌈n / 2⌉` hai, jo `(n + 1) / 2` neeche round kiya hua hai. Aur `k = 0` hamesha aata hai.

Observations:

- **Seema `(n + 1) / 2` hai, neeche round ki hui.** Even `n` ke liye ye `n / 2` hai; odd `n` ke liye ye neeche round kiye `n / 2` se 1 zyada hai.
- **Seema pahunchi jaati hai** scooters ko slots 1, 3, 5, ... me rakhkar, jo odd `n` par dono sire use karta hai.
- **Kam scooters aasaan hain.** Agar `k` scooters pehle `2k - 1` slots me aa jaayein, to baaki row bas khaali reh sakti hai.
- **`k = 0` koi khaas fail nahi hai.** Khaali row me koi 2 scooters bagal bagal nahi.

Aam taur par bahut si valid rows hoti hain, aur ye dekhna madad karta hai ki kitni. `n = 6, k = 2` lo. Rows hain `101000`, `100100`, `100010`, `100001`, `010100`, `010010`, `010001`, `001010`, `001001` aur `000101`: 10 rows. Inhe ginne ka ek saaf tareeka: aakhri ko chhodkar har scooter ke daayein ek khaali slot chipka do. Tab `101000` blocks `[10] [1] 0 0 0` ban jaata hai, aur `n` slots aur `k` scooters wali row `n - k + 1` cheezon me badal jaati hai, jinme se `k` scooter blocks hain. Un cheezon ka har kram ek valid row deta hai, aur har valid row theek 1 kram se aati hai. To ginti `C(n - k + 1, k)` hai, yahan `C(5, 2) = 10`. Ginti theek tab 0 hai jab `k > n - k + 1`, yaani `2k - 1 > n`: wahi seema jo humne gaps gin kar paayi.

### Brute force

Seedha tareeka hai `n` me se `k` slots ka har chunaav aazmaana aur niyam check karna:

```
for every set of k slots, in dictionary order:
    if no 2 chosen slots are next to each other:
        print the row and stop
print -1
```

Ye saaf taur par sahi hai, aur yahi hamara `brute.py` hai, jo pehle acche set se row banata hai. Par `C(n, k)` sets hain. `n = 40, k = 21` ke liye ye pehle hi lagbhag 1.3 · 10^11 hai, aur jab koi set nahi chalta, to `-1` print karne se pehle sab aazmaane padte hain. `n = 2 · 10^5` ke liye ginti behisaab se bhi aage hai. 0 aur 1 ki `2^n` strings likhna bhi `n = 60` ke liye bekaar hai.

Brute force phir bhi ek referee ki tarah kaam ka hai. 16 slots tak ki har row aur 0 se `n` tak har `k` par wo theek un jodon ke liye `-1` deta hai jahan `2k - 1 > n`, aur baaki sab ke liye row dhoondhta hai. Ye hamari seema ka ek tez, alag check hai: search likhne me humne formula use nahi kiya, to agar formula 1 se galat hota, jaise `(n + 1) / 2` ki jagah `n / 2`, to ye 2 `n = 5, k = 3` jaisi rows par turant alag jawab dete.

> **Note:** Exhaustive search ke liye dard wala case wo hai jiska jawab nahi: search ko `-1` bolne se pehle har candidate dekhna padta hai. Saabit seema wala construction `-1` 1 comparison me bolta hai.

### Optimal

Seema aur "baayein se bharo" wale observation ko jodo:

```
if k > (n + 1) / 2: print -1
else:
    row = n zeros
    for j = 0 to k - 1: row[2j] = '1'      // slots 1, 3, 5, ...
    print row
```

0-based positions me scooters `0, 2, 4, ..., 2(k - 1)` par jaate hain.

Chalo teesra sample shuru se chalaate hain, `n = 6, k = 2`. Seema `(6 + 1) / 2 = 3` hai, aur 2 ≤ 3, to row maujood hai. `000000` se shuru karo. `j = 0`: position 0 `1` ban jaati hai, `100000`. `j = 1`: position 2 `1` ban jaati hai, `101000`. Ho gaya: 2 scooters.

**Ye valid kyun hai?** `k ≤ (n + 1) / 2` hone par 3 niyam check karo.

- **Row ke andar:** aakhri scooter position `2(k - 1) = 2k - 2` par hai. `k ≤ (n + 1) / 2` se `2k - 1 ≤ n` milta hai, to `2k - 2 ≤ n - 1`, aakhri position. Har scooter row ke andar hai.
- **Theek `k` ones:** positions `0, 2, ..., 2k - 2` `k` alag positions hain, aur kuch aur set nahi hota.
- **Koi `11` nahi:** 2 scooters kam se kam 2 positions door hain, to unke beech ka slot `0` rehta hai.

**`k > (n + 1) / 2` hone par `-1` sahi kyun hai?** Ginti wale tark se `k ≥ 1` scooters ko kam se kam `2k - 1` slots chahiye, aur `k > (n + 1) / 2` ka matlab hai `2k - 1 > n`.

To jawab **theek** tab `-1` hai jab `k > (n + 1) / 2`, aur checker yahi test use karta hai.

Ab galat raaste.

Pehla hai **seema `n / 2`**. Ye natural lagti hai, "har 2 slots me 1 scooter", aur even `n` ke liye sahi hai. `n = 5, k = 3` ke liye ye `-1` print karti hai. **Ye galat jawab deta hai!** Row `10101` me 3 scooters hain. Seekh: `10` jaisa dohraaya pattern ek jode ke beech me khatam ho sakta hai, aur ant ka aadha joda `1` phir bhi ek scooter rakhta hai. C++ aur Java me integers ke saath `(n + 1) / 2` theek `⌈n / 2⌉` deta hai.

Doosra hai **slot 2 se bharna**, `0101...`. Ye `1010...` jaisa hi dikhta hai, bas khiska hua, aur zyadatar `k` ke liye valid hai. Par ye slot 1 barbaad karta hai. Odd `n` aur sabse bade `k` ke liye aakhri scooter ko slot `n + 1` chahiye, jo hai hi nahi. Agar code `01` ko `k` baar dohraakar `n` characters tak kaat de, to aakhri scooter chupchaap kho jaata hai: `n = 5, k = 3` sirf 2 scooters ke saath `01010` print karta hai. Bilkul pehle slot se shuru karna hi seema ko tang banata hai.

Teesra hai seema paas hone ke baad **`k` ko nazarandaaz karna**: poori alternating row `1010...` print karna. Usme sabse zyada scooters hain, `k` nahi. `n = 6, k = 2` ke liye ye 3 ke saath `101010` print karta hai. Construction ko `k` scooters ke baad rukna chahiye aur baaki khaali chhodna chahiye.

Chautha hai **`k = 0` par `-1` print karna**, ye sochkar ki "rakhne ko kuch nahi, to jawab nahi". Saare zeros wali row me theek 0 scooters hain aur koi `11` nahi, to wo valid jawab hai, aur akela jawab.

**Checker kaise likhoge?** `n` aur `k` padho. Agar `k > (n + 1) / 2`, to sirf `-1` accept karo. Warna 1 token padho. Check karo ki uski length theek `n` hai, usme sirf `0` aur `1` hain, usme theek `k` ones hain, aur usme `11` nahi hai. Row maujood hone par `-1` reject karo, aur ant me bache tokens reject karo. Checker ko apne program par har `n` ke liye 50 tak aur har `k` ke liye 0 se `n` tak chalao, aur upar ke saare 4 galat raaste ek second ke andar pakde jaate hain.

**C++: zeros ki row, phir baayein se har doosra slot.**

```cpp
int n, k;
cin >> n >> k;
if (k > (n + 1) / 2) {
    out += "-1\n";
    continue;
}
string s(n, '0');
for (int j = 0; j < k; j++) s[2 * j] = '1';
out += s;
out += '\n';
```

**Java: wahi `char` array ke saath.**

```java
int n = in.nextInt(), k = in.nextInt();
if (k > (n + 1) / 2) {
    out.append("-1\n");
    continue;
}
char[] s = new char[n];
Arrays.fill(s, '0');
for (int j = 0; j < k; j++) s[2 * j] = '1';
out.append(s).append('\n');
```

`char[]` ke saath `out.append(s)` characters jodta hai, array ka address nahi, to row text ki tarah print hoti hai.

Baayein-se-bharna akela sahi construction nahi hai. Daayein se bharna, `...0101` jo slot `n` par khatam ho, uska aaina hai aur unhi `k` ke liye chalta hai. Scooters ko barabar phailaana bhi dhyaan se karo to chalta hai, par usme division aur rounding chahiye, aur har rounding ek mauka hai ki 2 scooters bagal bagal aa jaayein. Contest me wo construction chuno jise saabit karna sabse aasaan ho: yahan positions `0, 2, 4, ...`, jiska proof 3 lines ka hai.

Speed par: output me 5 · 10^5 characters ho sakte hain. Har row ko string ki tarah banakar 1 bade output me jodna linear hai. C++ me `sync_with_stdio(false)` ke saath `cout << c` se character dar character print karna bhi theek hai, par Java me har character par `System.out.print(c)` bahut dheema hoga, kyunki har call ek synchronised stream se hokar jaati hai.

## Code likho

Pehle sanity checks:

- Kya seema `(n + 1) / 2` hai, `n / 2` nahi?
- Kya pehla scooter slot 1, position 0, me jaata hai?
- Kya loop theek `k` scooters ke baad rukta hai?
- Kya `k = 0` `n` zeros ki row print karta hai?
- Kya row bina spaces ke 1 string ki tarah print hoti hai?

[[code-tabs]]

Saare 5 programs seema check karte hain, phir zeros ki row se shuru karke positions `0, 2, ..., 2k - 2` par `1` rakhte hain. JavaScript `"10"` ko `k` baar dohraata hai, zeros jodta hai aur string ko `n` characters tak kaat ta hai, jisse wahi row milti hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain: `(5, 3)`, `(4, 3)` aur `(6, 2)`.

[[visual:parking-dry-run]]

5 slots ke liye seema 3 hai, aur scooters slots 1, 3 aur 5 me jaate hain. 4 slots ke liye seema 2 hai, to 3 scooters `-1` dete hain. 6 slots ke liye 2 scooters slots 1 aur 3 me jaate hain, aur slots 4 se 6 khaali rehte hain.

**Time complexity:** row banane ke liye har test O(n), to poori file O(total of n), zyada se zyada 5 · 10^5 kadam.

**Space complexity:** 1 test ki row aur output ke liye O(n).

Dilchasp observations:

- **Gaps ginne se seema milti hai.** Har 2 ke beech gap wali `k` cheezon ko `2k - 1` jagah chahiye.
- **Rounding maayne rakhti hai.** Seema `⌈n / 2⌉` hai, `⌊n / 2⌋` nahi; odd rows me 1 zyada aata hai.
- **Ek sire se bharo.** Scooters ko jitna ho sake baayein dabaana saabit karta hai ki seema tak har `k` chalta hai.
- **Chhota `k` mushkil nahi.** Wahi construction, jaldi roka hua, 0 se seema tak har `k` dhakta hai.

Humne kaise test kiya:

- Exhaustive search `brute.py` ne har chhota test jaancha.
- Sabse bade `k` ke saath odd `n` seema `n / 2` aur slot 2 se bharna pakadta hai.
- Seema se neeche ka `k` us row ko pakadta hai jo `k` ko nazarandaaz karti hai.
- `k = 0` us program ko pakadta hai jo khaali row ko impossible maanta hai.
- Seema se theek upar ka `k` aur `k = n` `-1` wali taraf check karte hain.
- 2 · 10^5 slots ki rows aur 5 · 10^5 ka total speed aur sabse bada output, lagbhag 500 KB, check karte hain.

Aam galtiyan:

- `n / 2` ko seema maanna.
- Slot 2 se shuru karke odd rows par ek scooter khona.
- `k` dekhe bina poori `1010...` row print karna.
- `k = 0` par `-1` print karna.
- Row ke characters ke beech spaces ke saath print karna.

Is chapter ki judi problems: `far-apart-neighbours` (ek aur "koi 2 bagal bagal nahi" niyam, permutation par), `distinct-sum-target` (ek seema, phir ek sire se bharna) aur `runs-binary-string` (aisi binary string jisme padosiyon ke beech badlaav ki di hui ginti ho).

Interview follow-ups:

- **Agar 2 scooters ke beech kam se kam `g` khaali slots chahiye?** Wahi ginti: `k` scooters ko `k + (k - 1)g` slots chahiye. Unhe positions `0, g + 1, 2(g + 1), ...` par rakho.
- **Agar slots ek gol ghera banaayein?** Tab slot 1 aur slot `n` bhi padosi hain, aur `n ≥ 2` ke liye seema ghatkar neeche round kiya `n / 2` ho jaati hai.
- **Agar kuch slots toote hon?** Row ko acche slots ke hisson me baanto. `L` length ka hissa `(L + 1) / 2` tak rakhta hai, aur total hisson ka jod hai.
- **Kitni valid rows hain?** `n` slots aur `k` scooters ke liye ye `C(n - k + 1, k)` hai: khaali slots ke aas paas ke `n - k + 1` gaps me se `k` chuno.
- **Agar dictionary order me sabse aakhir wali row chahiye?** Tab bhi baayein se bharo; `k` ones wali row `1010...`, phir zeros, sabse badi hai, kyunki jaldi aaya `1` der se aaye `1` ko harata hai.

**Revision card:** length `n` me `k` ones, koi `11` nahi: theek tab possible jab `k ≤ (n + 1) / 2` (`2k - 1` jagah ki ginti); positions `0, 2, ..., 2k - 2` par `1`, baaki zeros; jaal: `n / 2`, slot 2 se shuru, `k` ko nazarandaaz karna, `k = 0`.

**Gino ki valid jawab ko kya use karna padega, us ginti ko seema banao, aur phir jawab ko ek sire se dabaakar banao, taaki seema aur construction ek doosre ko saabit karein.**
