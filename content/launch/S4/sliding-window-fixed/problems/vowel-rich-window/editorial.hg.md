## Samasya

**Chhote letters ki ek line `s` aur ek length `k` di hai. `k` lagaatar letters me vowels (`a`, `e`, `i`, `o`, `u`, `y` nahi) ki sabse badi ginti dhoondho, aur wo 1-based position jahan aisa pehla tukda shuru hota hai.**

```
Input:
riyaazkaro
3

Output:
2 2
```

3 letters ke 8 tukde hain: `riy`, `iya`, `yaa`, `aaz`, `azk`, `zka`, `kar` aur `aro`. Unme 1, 2, 2, 2, 1, 1, 1 aur 2 vowels hain. Sabse zyada 2 hai, aur 2 vowels wala pehla tukda `iya` hai, jo position 2 par shuru hota hai. To hum `2 2` print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle bilkul saaf karte hain ki hum kya ginte hain aur kya print karte hain.

Tukda **theek `k` lagaatar letters** hai. Position `p` se shuru hone wala tukda `p, p + 1, ..., p + k - 1` ko dhakta hai. Uska aakhri letter maujood hona chahiye, to `p ≤ n - k + 1`, jahan `n` `s` ki length hai. Isse **`n - k + 1` tukde** milte hain. Example me `n = 10` aur `k = 3`, to 8 tukde, jaise upar likhe.

Ab wo details jo output tay karti hain:

- **Sirf `a`, `e`, `i`, `o` aur `u` vowels hain.** English class me `y` ko kabhi kabhi vowel kaha jaata hai, jaise "rhythm" me. Yahan nahi. Statement ye bold me kehta hai, aur hamare tests `y` se bhare hain.
- **Tie pehle tukde ko jaata hai.** Example me 4 tukdon me 2 vowels hain: positions 2, 3, 4 aur 8 par. Hum 2 print karte hain, sabse chhota.
- **Positions 1 se shuru hoti hain.** Code ke andar hum 0-based indices use karte hain, to print karte waqt badalna padega.
- **Hum 2 numbers print karte hain:** ginti, phir position.

Hal ka dhaancha, use jaanne se pehle:

```
read s, k -> for every piece: count its vowels -> keep the largest count (first on ties) -> print count and start
```

> **Note:** Input ko ek shabd aur ek number ki tarah padho. String me spaces nahi hain, to C++ me `cin >> s`, Java me `in.next()` ya Python me `split()` use 1 step me padh lete hain.

### Input ke baare me sawaal

- `s` kitni lambi? **1 se 2 · 10^5 letters.**
- Kaunse letters aa sakte hain? **Sirf `a` se `z`.** Na capitals, na spaces, na digits.
- Tukda kitna lamba? **1 se `n` tak.** `k = n` ke saath theek 1 tukda hai, poori line.
- Kya koi vowel bilkul na ho, ye ho sakta hai? **Haan.** Tab har tukde me 0 vowels hain, aur jawab `0 1` hai.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan,** kyunki kam se kam 1 tukda hai.
- Ginti kitni badi ho sakti hai? **Zyada se zyada `k`,** jab tukda poora vowels ka ho. Ye `int` me fit hoti hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Pehli shuruaat wala niyam position tay karta hai.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `s = riyaazkaro`, `k = 3` → `2 2`.

**Kyun ye example?** Isme best tukde (`iya`) ke andar ek `y` hai. Jo hal `y` ginta hai wo wahan 3 vowels paata hai aur `3 2` print karta hai. Isme 4 tukdon ke beech tie bhi hai, to aakhri tie rakhne wala hal `2 8` print karta hai.

**Example 2:** `s = rhythm`, `k = 3` → `0 1`.

**Kyun ye example?** Kisi tukde me vowel nahi hai. Jawab 0 hai, aur position pehla tukda, 1. Jo hal `y` ginta hai wo yahan `1 1` print karta hai.

**Example 3:** `s = udaipur`, `k = 7` → `4 1`.

**Kyun ye example?** `k` poori length hai, to theek 1 tukda hai. Galat seema wala loop, ya galat ginti ke letters se bana pehla tukda, yahan toot jaata hai.

Example 1 par index 0 se shuru karke har tukda haath se ginte hain. Letters indices 0 se 9 par hain: `r i y a a z k a r o`.

- Indices 0 se 2, `riy`: sirf `i` vowel hai. 1.
- Indices 1 se 3, `iya`: `i` aur `a`. 2.
- Indices 2 se 4, `yaa`: `a`, `a`. 2.
- Indices 3 se 5, `aaz`: 2.
- Indices 4 se 6, `azk`: 1.
- Indices 5 se 7, `zka`: 1.
- Indices 6 se 8, `kar`: 1.
- Indices 7 se 9, `aro`: `a`, `o`. 2.

Pehla 2 index 1 par hai, jo position 2 hai. Shabdon me yahi brute force hai: har tukda gino, pehla sabse bada rakho.

Observations:

- **Ginti bhi, sum ki tarah, khisak sakti hai.** Tukde ko 1 letter right khiskane par 1 letter aata hai aur 1 jaata hai. Naya letter vowel ho to ginti 1 badhti hai, aur purana tha to 1 ghatti hai.
- **Beech ke letters nahi badalte,** to unhe dobara ginna bekaar mehnat hai.
- **"Kya ye vowel hai?" check O(1) hona chahiye.** 26 entries ki table, har vowel ke liye 1 aur baaki ke liye 0, 1 lookup me jawab deti hai.
- **Best sirf strictly badi ginti par badalna chahiye,** taaki pehli shuruaat rahe.

### Brute force

Seedha tareeka har tukda shuru se ginta hai.

```
best = -1, start = 0
for p = 1 to n - k + 1:
    cnt = 0
    for j = p to p + k - 1:
        if s[j] is a vowel: cnt = cnt + 1
    if cnt > best: best = cnt, start = p
print best, start
```

Ye saaf taur par sahi hai: har tukda gina jaata hai, aur `>` tie par pehla tukda rakhta hai. Ye hamara `brute.py` hai, aur har chhota test check karta hai.

Kitna slow hai? `k` letters ke `n - k + 1` tukde, to `(n - k + 1) · k` checks. Har fixed window ki tarah, ye `k = 1` aur `k = n` par chhota hai aur `k = n / 2` ke paas sabse bada, lagbhag `n^2 / 4`. `n = 2 · 10^5` ke liye ye **10^10 checks** hain. Agar har check string `"aeiou"` me search hai, jaise bahut log likhte hain, to ye aur kai guna slow hai. 1 second se bahut upar. Hamare tests `n = 2 · 10^5` ke saath `k = 10^5` use karte hain.

> **Note:** "Kya ye vowel hai?" ko `"aeiou"` me search ya 5 comparisons ki tarah likhna har letter par ek baar theek hai. 10^10 baar chalne wale loop ke andar har extra step maayne rakhta hai. Asli ilaaj dobara ginna band karna hai, aur lookup table bache hue checks ko bhi sasta bana deti hai.

### Optimal

1 number rakho, `cnt`, abhi wale tukde me vowels ki ginti. Jab tukda 1 letter right khisakta hai:

- naya letter `s[i]` andar aata hai: vowel ho to 1 jodo;
- purana letter `s[i - k]` bahar jaata hai: vowel tha to 1 ghatao.

Table `isv` ke saath, jahan `isv[c - 'a']` vowel ke liye 1 aur baaki ke liye 0 hai, dono steps 1 line hain:

```
cnt = cnt + isv[s[i]] - isv[s[i - k]]
```

Ab indices, 0-based. Jo tukda index `i` par **khatam** hota hai wo `i - k + 1` se `i` tak dhakta hai. 1-based positions me uski shuruaat `i - k + 2` hai. Pehla tukda `i = k - 1` par khatam hota hai aur position 1 par shuru. Aakhri `i = n - 1` par khatam hota hai.

```
cnt = isv[s[0]] + ... + isv[s[k - 1]]     // the first piece
best = cnt, start = 1
for i = k to n - 1:
    cnt = cnt + isv[s[i]] - isv[s[i - k]]
    if cnt > best: best = cnt, start = i - k + 2
print best, start
```

1-based shuruaat `i - k + 2` wahi jagah hai jahan zyaadatar off-by-one bugs rehte hain, to use ek jaane hue case par check karo. Example 1 me tukda `iya` indices 1 se 3 hai, to wo `i = 3` par khatam hota hai. `i - k + 2 = 3 - 3 + 2 = 2`. Position 2, sahi. Ek aur check: aakhri tukda `i = n - 1` par khatam hota hai, to `n - 1 - k + 2 = n - k + 1` par shuru hota hai, jo theek wahi aakhri shuruaat hai jo humne shuru me nikaali thi.

Example 1 chalte hain:

- Pehla tukda `riy`: `cnt = 0 + 1 + 0 = 1`. best = 1, start = 1.
- `i = 3`: `a` andar, `r` bahar. `cnt = 1 + 1 - 0 = 2`. 1 se zyada, to best = 2, start = 2.
- `i = 4`: `a` andar, `i` bahar. `cnt = 2 + 1 - 1 = 2`. Barabar, zyada nahi: start 2 hi rehta hai.
- `i = 5`: `z` andar, `y` bahar. `cnt = 2 + 0 - 0 = 2`. Dekho ki `y` ke jaane se kuch nahi badalta, kyunki wo kabhi gina hi nahi gaya.
- `i = 6`: `k` andar, `a` bahar. `cnt = 1`.
- `i = 7`: `a` andar, `a` bahar. `cnt = 1`.
- `i = 8`: `r` andar, `z` bahar. `cnt = 1`.
- `i = 9`: `o` andar, `k` bahar. `cnt = 2`. Best ke barabar, zyada nahi.

Hum `2 2` print karte hain. Ginti 1, 2, 2, 2, 1, 1, 1, 2 haath wali ginti se bilkul milti hai.

2 chhote cases dikhate hain ki update ko koi khaas branch nahi chahiye. `i = 7` par ek vowel andar aata hai aur ek vowel usi waqt bahar jaata hai, aur `1 - 1 = 0` ginti ko waisa hi rakhta hai, jo sahi hai: tukde ne 1 `a` ko doosre se badla. Aur `k = 1` ke saath pehla tukda bas `s[0]` hai, har move akela letter badalta hai, aur jawab `1` aur pehle vowel ki position hai, ya agar koi nahi to `0 1`. Wahi 6 lines dono sambhaal leti hain, to yaad rakhne ko kuch extra nahi. Jab tum sliding window me kisi khaas case ke liye `if` jodne lago, pehle check karo ki seedha "naya jodo, purana hatao" niyam use pehle se cover karta hai ya nahi.

**Ye sahi kyun hai?** Loop se pehle `cnt` indices 0 se `k - 1` me vowels ki ginti hai. Agar step `i` se pehle wo indices `i - k` se `i - 1` ginta hai, to `isv[s[i]]` jodna aur `isv[s[i - k]]` ghatana use indices `i - k + 1` se `i` ginne wala bana deta hai, yaani `i` par khatam hone wala tukda. To har tukde ko uski sachchi ginti milti hai. `best` ab tak ki sabse badi ginti hai, aur kyunki wo sirf strictly badi ginti par badalta hai, `start` wo pehla tukda hai jo us tak pahuncha.

Ab lalchaane wale galat mod.

Pehla hai **`y` ginna**. Online milne wale bahut vowel functions `"aeiouy"` use karte hain, ya learner ko school se `y` yaad rehta hai. Example 1 par tukda `iya` me tab 3 "vowels" hain, aur program `3 2` print karta hai. **Par ye galat jawab deta hai!** Statement vowels ko define karta hai, aur code ko statement follow karna chahiye, yaaddasht nahi. Hamare tests me vowels ke paas bahut saare `y` wali lambi lines hain, to ye bug turant fail hota hai.

Doosra galat mod `>=` hai. Jab sirf sabse badi ginti chahiye to ye `>` jaisa lagta hai. Par `>=` ke saath same ginti wala har baad ka tukda jagah le leta hai, aur Example 1 par program `2 8` print karta hai. Tie ka niyam operator tay karta hai.

Teesra galat mod pehle tukde ka size hai. `for (i = 0; i <= k; i++)` likhna `k + 1` letters ginta hai. Phir slide wahi size rakhta hai, aur har ginti galat length ki hoti hai. Example 1 par pehla tukda 2 vowels wala `riya` ban jaata hai, aur jawab `3 2` (`iyaa` se) ho jaata hai. Ilaaj hai size ko zor se bolna: indices 0 se `k - 1` `k` letters hain, to loop `i < k` hai.

Chautha galat mod har tukda dobara ginna hai, upar wala brute force. Ye chhote tests par sahi jawab deta hai, to poora laga sakta hai. Sirf `n / 2` ke paas `k` wala bada test dikhata hai ki ye O(n · k) hai.

> **Note:** C++ aur Java me, jab keys chhote letters hon, `map` ya `HashMap` ki jagah 26 entries wala count array use karo. `isv[c - 'a']` 1 memory read hai; map lookup usi jawab ke liye bahut zyada kaam karta hai.

**C++: 26 entries ki table aur khisakti ginti.**

```cpp
int isv[26] = {0};
for (char c : string("aeiou")) isv[c - 'a'] = 1;
int cnt = 0;
for (int i = 0; i < k; i++) {
    cnt += isv[s[i] - 'a'];
}
int best = cnt;
int start = 1;
for (int i = k; i < n; i++) {
    cnt += isv[s[i] - 'a'] - isv[s[i - k] - 'a'];
    if (cnt > best) {
        best = cnt;
        start = i - k + 2;
    }
}
cout << best << " " << start << "\n";
```

Naam `cnt` jaan boojh kar hai: `count` C++ library ka ek function hai, aur `using namespace std;` ke saath aise naam dobara use na karna behtar hai.

**Java: wahi `charAt` ke saath.**

```java
int[] isv = new int[26];
for (char c : "aeiou".toCharArray()) isv[c - 'a'] = 1;
int cnt = 0;
for (int i = 0; i < k; i++) {
    cnt += isv[s.charAt(i) - 'a'];
}
int best = cnt;
int start = 1;
for (int i = k; i < n; i++) {
    cnt += isv[s.charAt(i) - 'a'] - isv[s.charAt(i - k) - 'a'];
    if (cnt > best) {
        best = cnt;
        start = i - k + 2;
    }
}
System.out.println(best + " " + start);
```

`s.charAt(i) - 'a'` 0 se 25 tak ka `int` hai, to wo seedha array index ki tarah kaam karta hai.

## Code likho

Submit karne se pehle sanity checks:

- Kya vowels theek `a e i o u` hain, bina `y` ke?
- Kya pehla tukda theek `k` letters ka hai, indices 0 se `k - 1`?
- Kya loop `i = k` se `i = n - 1` tak chalta hai, `s[i]` jodta aur `s[i - k]` hatata hai?
- Kya comparison `>` hai, taaki tie par pehli shuruaat rahe?
- Kya print hui shuruaat 1-based hai, `i - k + 2`?
- `k = n` ke saath, kya jawab poori line ke vowels ki ginti aur shuruaat 1 hai?

[[code-tabs]]

Saare 5 programs pehla tukda ginte hain, phir 1 jod aur 1 ghataav se 1 letter ek baar me khiskate hain, aur best ko sirf strictly badi ginti par badalte hain. C++, Java aur C 26 entries ki table use karte hain; Python 5 vowels ka set use karta hai, jahan `True` aur `False` 1 aur 0 ki tarah judte hain; JavaScript 5 comparisons wala chhota function use karta hai, jo kaafi tez hai kyunki har letter par sirf 2 baar chalta hai.

## Jaancho aur seekho

Example 1 par code chalao aur ginti ko khiskate dekho.

[[visual:vowel-piece-dry-run]]

Pehle tukde `riy` me 1 vowel hai. Agle tukde `iya` me 2 hain, aur wo position 2 par best ban jaata hai. Baad ke tukde phir 2 tak pahunchte hain par kabhi zyada nahi, to jawab `2 2` hi rehta hai.

**Time complexity:** O(n). Pehla tukda `k` lookups leta hai, aur `n - k` moves me se har ek 2 lookups aur 1 comparison. `n = 2 · 10^5` ke liye ye ek million steps se kam hai, jabki `k = n / 2` par brute force 10^10 karta hai.

**Space complexity:** String ke liye O(n), plus 26 entries ki table. Window khud 1 number hai, `cnt`.

Dilchasp observations:

- **Koi bhi ginti khisak sakti hai, sirf sum nahi.** "Kitne vowels" har move par 1 badhta ya 1 ghatta hai, bilkul total ki tarah.
- **Letter table search se behtar hai.** 26 entries "kya ye vowel hai?" ka jawab 1 step me deti hain.
- **Definition yaaddasht se upar hai.** `y` vowel hai ya nahi, ye is problem ka niyam hai, aur code statement follow karta hai.
- **Tie ka niyam operator me rehta hai.** `>` pehla rakhta hai, `>=` aakhri.

Humne kaise test kiya:

- Brute force ne, har tukda ginkar, har chhota test check kiya.
- Vowels ke paas bahut saare `y` wali lines `y` ginne wale hal ko pakadti hain.
- Jahan ek chhota block dohraata hai, aisi lines har tukde ko tie banati hain, jo `>=` ko pakadta hai.
- `k = n` wale tests, aur wo tests jahan sirf pehla ya sirf aakhri tukda best hai, galat size ke pehle tukde aur jaldi rukne wale loop ko pakadte hain.
- Bina kisi vowel wali lines jawab `0 1` check karti hain, aur sirf vowels wali lines jawab `k 1`.
- `n / 2` ke paas `k` ke saath 2 · 10^5 letters ki lines brute force se lagbhag 10^10 checks karwaati hain.

Aam galtiyan:

- `y` ko vowel ginna.
- `>=` use karke aakhri tie print karna.
- Pehla tukda `k - 1` ya `k + 1` letters se banana.
- `i - k + 2` ki jagah 0-based shuruaat, `i - k + 1`, print karna.
- Har tukda shuru se dobara ginna.

Is chapter ke related problems: `k-hour-rain-average` aur `window-sums-printout` ginti ki jagah sum khiskate hain, `min-recolor-k-run` "galat" items ki ginti khiskakar theek karne ke liye sabse sasti window dhoondhta hai, aur `window-all-distinct-count` 1 number ki jagah window ke andar 26 counts ki poori table rakhta hai.

Interview follow-ups:

- **Agar capital letters bhi aa sakte hon to?** Pehle har letter ko lower-case karo, ya table ko 128 entries lambi banao aur `a` aur `A` dono mark karo.
- **Agar sabse kam vowels wala tukda chahiye to?** `<` ke saath sabse chhoti ginti rakho; baaki sab wahi rehta hai.
- **Agar tukde ki length tay na ho aur kam se kam `m` vowels wala sabse chhota tukda chahiye to?** Ye variable-size window hai, agla chapter: right sira badhao, aur jab tak ginti kam se kam `m` rahe, left sira chhota karo.
- **Agar sirf best nahi, har tukde ki ginti chahiye to?** Har move ke baad `cnt` print karo, bilkul `window-sums-printout` ki tarah.
- **Agar kai queries hon, har ek ka apna `k`?** Vowels ka prefix count ek baar banao; tab kisi bhi tukde ki ginti O(1) me `pre[r] - pre[l - 1]` hai.

**Revision card:** 26 entries ki vowel table (`y` nahi); indices 0 se `k - 1` par `cnt`; `i = k` se `n - 1` tak `cnt += isv[s[i]] - isv[s[i - k]]`; sirf `>` par badlo; start = `i - k + 2`; O(n).

**Window koi bhi aisi ginti utha sakti hai jo 1 andar aur 1 bahar se badle: kya ginna hai ye statement se tay karo, phir har move par 2 lookups baaki kaam kar dete hain.**
