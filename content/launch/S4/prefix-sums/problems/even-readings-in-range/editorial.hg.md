## Samasya

**`n` temperature readings poori sankhyaon me di hain, kuch negative, aur `q` sawaal `(l, r)` (1-based, dono sire shaamil). Har sawaal ke liye print karo ki readings `a_l` se `a_r` me se kitni even hain.**

```
Input:
6 3
-3 4 0 -8 7 -6
1 3
2 6
5 5

Output:
2
4
0
```

Ghante 1 se 3 hain `-3, 4, 0`, aur unme se 2, yaani 4 aur 0, even hain. Ghante 2 se 6 hain `4, 0, -8, 7, -6`, aur 7 ko chhod kar sab even hain, to 4. Akela ghanta 5 hai 7, jo odd hai, to 0.

## Samasya samjho

Turant code par mat koodo. Is samasya ke 2 alag hisse hain, aur har ek ka apna jaal hai. Chalo ek-ek karke lete hain.

Pehla hissa khud sawaal hai: "range me kitne?" Ye ek **ginti** hai, readings ka jod nahi. Humein farak nahi padta ki kitni thand thi, sirf ye ki har reading even hai ya nahi.

Doosra hissa hai shabd **even**, aise numbers ke liye jo negative ho sakte hain. Koi number even hai jab wo 2 se bina kuch bache bhaag ho jaaye. To:

- `0` even hai, kyunki `0 = 2 · 0`.
- `-4` even hai, kyunki `-4 = 2 · (-2)`.
- `-7` odd hai, kyunki koi poori sankhya 2 se guna hokar `-7` nahi deti.

Kaagaz par ye saaf hai. Code me nahi, aur kyun nahi, ye hum neeche dekhenge.

Hal ka dhaancha:

```
read n, q and the readings a[1..n]
prepare something once
for each question (l, r): print how many of a[l..r] are even
```

Abhi tak ye `rainfall-range-totals` jaisa dikhta hai. Farak ye hai ki hum jodte kya hain.

> **Note:** Jab samasya kahe "range ke un elements ko gino jinme koi property hai", to khud se poochho: kya main us property ko har element ke liye 0 ya 1 likh sakta hoon? Agar haan, to ginti ek jod hai, aur range sum ka har auzaar uske liye kaam karta hai.

### Input ke sawaal

- Kitni readings? **1 se 10^5 tak.**
- Kaunsi values? **-60 se 60 tak ki poori sankhyaayein.** Yahan negative values aam hain; Dras Bharat ki sabse thandi jagahon me se ek hai.
- Kya 0 ho sakta hai? **Haan, aur 0 even hai.**
- Kya ghante 1-based hain? **Haan,** ghanta 1 pehli reading hai.
- Kitne sawaal? **1 se 4 · 10^4 tak,** har ek me `1 ≤ l ≤ r ≤ n`.

### Output ke sawaal

- Kitni lines? **Theek `q`, order me.**
- Jawab kis range me hai? **0 se `r - l + 1` tak.** 0 jab range ki koi reading even na ho, `r - l + 1` jab saari hon.
- Kya overflow hai? **Nahi.** Ginti zyada se zyada `10^5` hai, to `int` theek hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples haath se karte hain.

**Example 1:** `a = -3 4 0 -8 7 -6`, sawaal `1 3`, `2 6`, `5 5` → `2`, `4`, `0`.

**Kyun ye example?** Isme negative odd (`-3`), negative even (`-8`, `-6`), 0, ek positive even (`4`) aur ek positive odd (`7`) mile hue hain. Har tarah ki reading hai. Isme ek aisa sawaal bhi hai jo ek akela odd ghanta hai, jiska jawab 0 hai.

**Example 2:** `a = -1 -2 -3 -4 -5`, sawaal `1 5`, `2 4` → `2`, `2`.

**Kyun ye example?** Saari readings negative hain, aur unme se 3 odd hain. Yahi example sabse aam parity bug todta hai, jaise hum dekhenge. Ye "kya -3 odd hai?" ka jawab pakke haan se deta hai.

**Example 3:** `a = 0 0 0 0`, sawaal `1 4`, `3 3` → `4`, `1`.

**Kyun ye example?** Ye check karta hai ki 0 even gina jaaye. Jo program "positive aur even" ya "zero nahi" test karta hai use yahan 4 ki jagah 0 milta hai.

Chalo Example 1 haath se karte hain, ghante 1 se. Har reading ke liye poochhte hain "even?":

- ghanta 1: `-3`. 2 se bhaag: `-1.5`, poori nahi. **Odd.**
- ghanta 2: `4`. `4 / 2 = 2`. **Even.**
- ghanta 3: `0`. `0 / 2 = 0`. **Even.**
- ghanta 4: `-8`. `-8 / 2 = -4`. **Even.**
- ghanta 5: `7`. `3.5`. **Odd.**
- ghanta 6: `-6`. `-3`. **Even.**

Har even reading ke neeche 1 aur har odd ke neeche 0 likho:

```
hour      1   2   3   4   5   6
reading  -3   4   0  -8   7  -6
flag      0   1   1   1   0   1
```

Ab sawaal `1 3` hai "ghante 1 se 3 ke neeche kitne 1?": `0 + 1 + 1 = 2`. Sawaal `2 6` hai `1 + 1 + 1 + 0 + 1 = 4`. Sawaal `5 5` hai `0`. Range ki even readings ginna us range ke **flags jodna** hai.

Observations:

- **Ginti 0/1 flags ka jod hai.** Readings flags ban jaayein, to ye lesson wali range-sum samasya hai.
- **Flags kabhi nahi badalte.** Har reading ko sawaalon se pehle ek baar flag me badal sakte hain.
- **To prefix trick lagti hai.** `pre[i]` ko ghante 1 se `i` tak ki even readings ki ginti maano. Tab jawab `pre[r] - pre[l - 1]` hai, jaise 1-based indexes wale kisi bhi range sum me.
- **Asli khatra flag nikaalne me hai.** Negative numbers ke liye "even" galat nikla to sab toot jaata hai, aur wo bhi chupchaap.

### Brute force

Seedha tareeka har sawaal ki har reading dekhta hai.

```
for each question (l, r):
    cnt = 0
    for i = l to r:
        if a[i] % 2 == 0: cnt += 1
    print cnt
```

Ye sahi hai aur yahi hamara `brute.py` hai. Ye har sawaal me `n` readings tak check karta hai, to kul `n · q`: limits par `10^5 · 4 · 10^4 = 4 · 10^9` checks. Har check ek `%` bhi karta hai, jo dheemi arithmetic operations me se ek hai. Bahut slow, par chhote tests check karne ke liye ekdum sahi.

### Optimal

**Step 1: flags.** `i` ko 1 se `n` tak chalao, agar `a[i] % 2 == 0` to `ev[i] = 1`, warna `ev[i] = 0`.

**Step 2: prefix counts.** `pre[0] = 0`, aur `pre[i] = pre[i - 1] + ev[i]`. To `pre[i]` ghante 1 se `i` tak ki even readings ki ginti hai.

**Step 3: jawab.** Har sawaal ke liye `pre[r] - pre[l - 1]` print karo.

Chalo Example 1 ke liye index 0 se banate hain:

- `pre[0] = 0`.
- ghanta 1: `-3 % 2` 0 nahi, flag 0, `pre[1] = 0 + 0 = 0`.
- ghanta 2: `4 % 2 = 0`, flag 1, `pre[2] = 0 + 1 = 1`.
- ghanta 3: `0 % 2 = 0`, flag 1, `pre[3] = 1 + 1 = 2`.
- ghanta 4: `-8 % 2 = 0`, flag 1, `pre[4] = 2 + 1 = 3`.
- ghanta 5: `7 % 2 = 1`, flag 0, `pre[5] = 3 + 0 = 3`.
- ghanta 6: `-6 % 2 = 0`, flag 1, `pre[6] = 3 + 1 = 4`.

To `pre = 0 0 1 2 3 3 4`. Sawaal:

- `1 3`: `pre[3] - pre[0] = 2 - 0 = 2`. ✓
- `2 6`: `pre[6] - pre[1] = 4 - 0 = 4`. ✓
- `5 5`: `pre[5] - pre[4] = 3 - 3 = 0`. ✓

Sanity checks: `pre[6] = 4` poore log ki even readings ki ginti hai, aur humne 1 wale 4 flags gine. Prefix count har ghante par ya to wahi rehta hai ya theek 1 badhta hai, to `pre[i] - pre[i - 1]` hamesha 0 ya 1 hai. Agar tumhara `pre` kabhi 2 se uchhle, ya neeche jaaye, to flags galat hain.

**Ye sahi kyun hai?** Har `ev[i]` theek tab 1 hai jab `a[i]` even ho. `pre[i]` `ev[1..i]` ka jod hai, yaani ghante 1 se `i` tak ki even readings ki ginti. Antar `pre[r] - pre[l - 1]` `ev[l..r]` ka jod hai, yaani ghante `l` se `r` tak ki even readings ki ginti.

Ab wo hissa jo is samasya ko apna alag page deta hai: **negative numbers ke saath `%` operator.**

C, C++, Java aur JavaScript me integer division **zero ki taraf round** hota hai, aur remainder ko **dividend ka sign** milta hai. To:

```
 7 % 2  ->  1
-7 % 2  -> -1      (because -7 / 2 is -3, and -3 * 2 + (-1) = -7)
-8 % 2  ->  0
```

Python me integer division **neeche ki taraf** (minus infinity ki taraf) round hota hai, aur remainder ko **divisor ka sign** milta hai. To Python me `-7 % 2` hai `1`, aur `-7 // 2` hai `-4`.

Parity ke liye iska matlab kya hai? Odd negative number ka 2 se remainder C++, Java aur JavaScript me **-1** hai, kabhi 1 nahi. Even number ka har language me 0 hai. To:

- `x % 2 == 0` har jagah "even" ka **sahi** test hai.
- `x % 2 != 0` har jagah "odd" ka **sahi** test hai.
- `x % 2 == 1` C++, Java aur JavaScript me "odd" ka **galat** test hai: ye kehta hai `-7` odd nahi hai.

> **Note:** Parity ke liye remainder ko hamesha 0 se compare karo. `x % 2 == 0` matlab even aur `x % 2 != 0` matlab odd, har language me, har sign ke liye. C++ aur Java me ek aur safe test `(x & 1) == 0` hai, kyunki negative odd number ka sabse neeche wala bit bhi 1 hi hota hai.

Ab lalchaane wale galat raaste.

**Galat raasta 1: odd wale `x % 2 == 1` se gino.** Kuch log odd readings ginna aur ghatana pasand karte hain: `answer = (r - l + 1) - odd`. Ye idea theek hai. Test nahi. C++ me flag `x % 2 == 1` `-3` ke liye false hai, to `-3` odd nahi gina jaata, aur isliye even gina jaata hai. **Lekin ye galat jawab hai!** Example 2 (`-1 -2 -3 -4 -5`) par koi reading `x % 2 == 1` pass nahi karti, to odd ginti 0 hai aur program 2 ki jagah `5 - 0 = 5` jawab deta hai. Yahi code Python me sahi hai, jahan `-3 % 2` 1 hai. To ek language me chalne wala hal doosri me fail ho sakta hai. **Auzaar ke thaile ke liye seekh: negative numbers aate hi `% 2 == 1` "odd" nahi rehta.**

**Galat raasta 2: remainder ko hi flag bana do.** `odd[i] = odd[i - 1] + a[i] % 2` likhna lalchaata hai, kyunki remainder "pehle se hi 0 ya 1 hai". Non-negative numbers ke liye hai. Java me `-3` ke liye wo `-1` hai, to odd ginti 1 **ghat** jaati hai. Example 2 par ghante 1 se 5 ki "odd ginti" ban jaati hai `-1 + 0 - 1 + 0 - 1 = -3`, aur program jawab deta hai `5 - (-3) = 8`, readings se zyada even readings. Negative ho sakne wali ginti pakka sanket hai ki koi flag 0 ya 1 nahi tha.

**Galat raasta 3: wahi purana off-by-one.** Sahi flags ke saath `pre[r] - pre[l]` ghanta `l` chhod deta hai. Example 1 par `2 6` deta hai `pre[6] - pre[2] = 4 - 1 = 3`, ghante 2 ki even reading 4 kho kar. Hamare tests me aisi ranges hain jinki akeli even reading ghante `l` par hai, to ye version wahan 0 jawab deta hai.

**C++: flags aur prefix counts.**

```cpp
vector<int> a(n + 1, 0), ev(n + 1, 0), pre(n + 1, 0);
for (int i = 1; i <= n; i++) cin >> a[i];
for (int i = 1; i <= n; i++) {
    ev[i] = (a[i] % 2 == 0) ? 1 : 0;
    pre[i] = pre[i - 1] + ev[i];
}
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    int cnt = pre[r] - pre[l - 1];
    out += to_string(cnt);
    out += '\n';
}
```

Flag test 0 se compare karta hai, to ye `-3` aur `-8` dono ke liye sahi hai. Sab kuch `int` hai: readings chhoti hain aur ginti zyada se zyada `10^5`. `ev` array sakhti se zaroori nahi, kyunki flag seedha `pre` me jod sakte the, par use rakhne se 2 steps dikhte hain aur debug aasan hota hai.

**Java: wahi steps.**

```java
int[] a = new int[n + 1], ev = new int[n + 1], pre = new int[n + 1];
for (int i = 1; i <= n; i++) a[i] = in.nextInt();
for (int i = 1; i <= n; i++) {
    ev[i] = (a[i] % 2 == 0) ? 1 : 0;
    pre[i] = pre[i - 1] + ev[i];
}
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    int cnt = pre[r] - pre[l - 1];
    out.append(cnt).append('\n');
}
System.out.print(out);
```

Java ka `%` C++ jaisa behave karta hai: `-7 % 2` hai `-1`. `Integer.parseInt` humare liye minus sign padh leta hai, to negative readings ke liye koi alag padhne ka code nahi chahiye.

## Code likho

Agar flag sahi hai, to baaki wahi prefix sum hai jo tum jaante ho. Pehle sanity checks:

- Kya flag `a[i] % 2 == 0` hai, 0 se compare, 1 se nahi?
- Kya har flag theek 0 ya 1 hai, kabhi `-1` nahi?
- Kya `pre` size `n + 1` ka hai, `pre[0] = 0` ke saath?
- Kya jawab `pre[r] - pre[l - 1]` hai?
- Kya 0 even gina jaata hai?
- Kya negative readings apne minus sign ke saath sahi padhi jaati hain?

[[code-tabs]]

C reference comparison `(x % 2 == 0)` ko seedha `pre` me jodta hai, kyunki C me comparison pehle se hi `int` 0 ya 1 hai. JavaScript wala `=== 0` se compare karta hai, usi wajah se jo C++ me hai: JavaScript me bhi `-7 % 2` hai `-1`.

> **Note:** Agar tum ek se zyada language me likhte ho, to 1 parity test rakho jo sab me sahi ho, `x % 2 == 0`, aur use har jagah use karo. Tab language badalne se wo toot nahi sakta.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain. Hum dekhenge har reading flag banti hai, prefix count badhta hai, aur har sawaal 1 ghatav se hal hota hai.

[[visual:even-count-dry-run]]

Flags hain `0 1 1 1 0 1` aur `pre = 0 0 1 2 3 3 4`. Sawaal padhte hain `pre[3] - pre[0] = 2`, `pre[6] - pre[1] = 4` aur `pre[5] - pre[4] = 0`. Output `2`, `4`, `0` hai.

**Time complexity:** flags aur prefix counts banane ke liye 1 pass, phir har sawaal par 1 ghatav: `O(n + q)`. Limits par ye `4 · 10^9` ki jagah lagbhag `1.4 · 10^5` kadam hain.

**Space complexity:** readings, flags aur `pre` ke liye `O(n)`. Flags ko seedha `pre` me jod kar hata sakte hain, par `pre` khud chahiye.

Dilchasp observations:

- **Ginna 0/1 flags jodna hai.** "Range me kitno me property P hai?" range sum ban jaata hai jaise hi P ek 0/1 flag ho. Yahi trick vowels, primes, kisi limit se upar ke din, ya koi bhi haan/na property ginti hai.
- **Negative numbers ki parity language ka sawaal hai.** Maths har jagah ek hai. `%` operator nahi: C, C++, Java aur JavaScript zero ki taraf round karte hain, Python neeche ki taraf.
- **Remainders ko 0 se compare karo.** `x % 2 == 0` aur `x % 2 != 0` har language me safe hain. `x % 2 == 1` nahi.
- **Prefix count har kadam 0 ya 1 badhta hai.** Ye ek tez debug check hai, aur isiliye yahan ginti ko kabhi 64 bits nahi chahiye.
- **Odd aur even ek hi flag ke 2 pehlu hain.** Odd ginti = `(r - l + 1) - even count`, aur kisi ko bhi ginna theek hai, bas flag sahi ho.

Humne kaise test kiya:

- Brute force ne, har reading ko `% 2 == 0` se test karke, har chhota test check kiya.
- Samples 1 aur 2 aur kai edge tests me negative odd readings hain, jo `x % 2 == 1` aur `x % 2` jodne dono ko todti hain.
- Zyaadatar negative odd numbers wale tests in bugs ko lagbhag har sawaal par fail karte hain.
- 0 ki readings, aur -60 aur 60 ki, values ki range ke chhor check karti hain.
- Aisi ranges jinki akeli even reading ghante `l` par hai, `pre[r] - pre[l]` pakadti hain.
- Aise logs jahan har reading odd hai (har jawab 0) aur jahan har reading even hai (har jawab `r - l + 1`), output ke chhor check karte hain.

Aam galtiyan:

- C++, Java ya JavaScript me odd ko `x % 2 == 1` se test karna.
- `x % 2` ko aise jodna jaise wo hamesha 0 ya 1 ho.
- Bhoolna ki 0 even hai.
- `pre[r] - pre[l - 1]` ki jagah `pre[r] - pre[l]`.
- Python me hal likhna, jahan `-7 % 2` 1 hai, phir use `== 1` ke saath C++ me le jaana aur matlab ka badlaav na dekhna.

Is chapter ki related problems: `rainfall-range-totals` (seedha range sum) aur `vowel-count-queries` (string ke letters par wahi ginti wali trick). `over-runs-zero-based` 0-based sawaalon ke saath wahi prefix dikhata hai.

Interview follow-ups:

- **Agar ek hi range ke liye even aur odd dono ginti chahiye?** Even flags ka 1 prefix banao. Odd ginti `(r - l + 1) - even` hai. Doosra array nahi chahiye.
- **Agar property "k se divisible" ho?** Flag `a[i] % k == 0` lo. Ye negative values ke liye usi wajah se safe hai: `k` ke multiple ka remainder har language me 0 hai.
- **Agar chahiye "3 se bhaag dene par remainder 1", negatives ke saath?** Ab sign maayne rakhta hai. Pehle normalise karo: `((x % 3) + 3) % 3` C++ aur Java me har `x` ke liye 0, 1 ya 2 deta hai, Python ke `x % 3` jaisa.
- **Agar bahut saari alag properties hon, jaise mod 10 ke har remainder ki ginti?** 10 prefix arrays rakho, har remainder ka ek, 1 pass me bane hue. Har sawaal phir 1 array se 2 numbers padhta hai.
- **Agar sawaalon ke beech readings badlein?** Ek update bahut saari `pre` values badalta hai. Flags par Fenwick tree updates aur ginti dono `O(log n)` me sambhaalta hai.

**Revision card:** flag `ev[i] = (a[i] % 2 == 0) ? 1 : 0`; `pre[i] = pre[i - 1] + ev[i]`; jawab `pre[r] - pre[l - 1]`; `O(n + q)`; odd ko kabhi `x % 2 == 1` se test mat karo aur `x % 2` ko kabhi seedha mat jodo, kyunki C++, Java aur JavaScript me `-7 % 2` hai `-1`.

**Ginti bas 0/1 flags ka jod hai, aur flag utna hi achha hai jitna use banane wala test: remainder ko 0 se compare karo, aur negative numbers tumhe dhokha nahi de sakte.**
