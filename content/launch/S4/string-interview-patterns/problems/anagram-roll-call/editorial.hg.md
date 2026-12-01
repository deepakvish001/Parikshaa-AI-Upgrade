## Samasya

**`n` wall words aur `q` bole gaye words diye hain. Har bole gaye word ke liye print karo ki wall ke kitne words uske anagrams hain (same letters, utni hi baar, kisi bhi kram me). Dohraaye gaye wall words har baar ginte hain.**

```
Input:
5 3
pans snap naps span pan
naps nap pass

Output:
4
1
0
```

Wall words `pans`, `snap`, `naps` aur `span` sab `a`, `n`, `p` aur `s` ek-ek baar use karte hain, to bole gaye word `naps` ke wall par 4 anagrams hain (khud ko milakar). `nap` sirf `pan` se milta hai. `pass` me 2 `s` hain aur koi `n` nahi, to usse kuch nahi milta.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki yahan "anagram" ka matlab kya hai, kyunki iski har detail code me pahunchti hai.

Do words **anagrams** tab hain jab wo **same letters, utni hi baar** use karein. Kram maayne nahi rakhta. Chalo definition ko kuch jodiyon par aazmaate hain:

- `naps` aur `span`: dono me 1 `a`, 1 `n`, 1 `p`, 1 `s`. **Anagrams.**
- `naps` aur `naps`: same word. **Anagrams.** Har word khud ka anagram hai, to jo bola gaya word wall par likha hai, wo us wall word ko ginta hai.
- `aab` aur `abb`: letters ka same set `{a, b}`, par `aab` me 2 `a` hain aur `abb` me 2 `b`. **Anagrams nahi.** Ginti maayne rakhti hai, sirf ye nahi ki kaunse letters aaye.
- `nap` aur `naps`: alag lambai. **Anagrams nahi.** Anagrams ki lambai hamesha same hoti hai.

Do aur niyam output tay karte hain:

- **Wall ka har word alag ginta hai.** Agar `tea` 2 baar likha hai, to `eat` bolne par wo 2 baar ginta hai.
- **Har bole gaye word ka apna jawab hai**, har ek ki 1 line, usi kram me jisme bole gaye. 0 ki ginti `0` print hoti hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read the wall words -> prepare something once -> for each called word: count wall anagrams quickly -> print 1 count per line
```

"Kuch ek baar taiyaar karo" hi poori tarkeeb hai. Hum pata karenge ki kya taiyaar karna hai.

> **Note:** Jab problem ek hi tay collection (yahan wall) ke baare me ek hi sawaal kai baar (yahan `q` baar) poochhe, to pehle khud se poochho: collection ke baare me ek baar kya nikaal sakta hoon, taaki har sawaal sasta ho jaaye?

### Input ke baare me sawaal

- Kitne wall words? **1 se 10^5 tak.**
- Kitne bole gaye words? **1 se 10^5 tak.**
- Kaunse characters? **Sirf chhote letters `a` se `z`.** Capitals nahi, digits nahi, word ke andar spaces nahi. Isi liye ek word ko batane ke liye 26 counts kaafi hain.
- Word kitna lamba? **Kam se kam 1 letter.** Ek word bahut lamba ho sakta hai, par **saare `n + q` words milakar zyada se zyada `6 · 10^5` letters hain.**
- Kya wall par dohraav ho sakta hai? **Haan,** aur sab ginte hain.
- Kya bola gaya word wall par bhi ho sakta hai? **Haan,** aur tab wo khud ka anagram gina jaata hai.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`,** har bole gaye word ki 1.
- Ek jawab kitna bada ho sakta hai? **Zyada se zyada `n`, yaani 10^5.** `int` kaafi hai.
- Kya hamesha jawab hai? **Haan,** ek ginti, shayad 0.

Chhote sawaal, par har ek code badalta hai: 26 letters hume chhoti key dete hain, dohraav ka matlab hai ki hum sirf nishaan nahi lagaate balki ginte hain, aur `q` 10^5 tak hai to har sawaal tez hona chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** wall `pans snap naps span pan`, calls `naps nap pass` → `4 1 0`.

**Kyun ye example?** Isme 4 anagrams ka ek group hai, ek chhota word `pan` jo letters share karta hai par ginti nahi, aur ek call `pass` jiski lambai bade group jaisi hai par letters alag. Ye itna chhota hai ki dimaag me jaancha ja sake.

**Example 2:** wall `aab abb bab aba`, calls `aab ab` → `2 0`.

**Kyun ye example?** Har word sirf `a` aur `b` use karta hai. Sirf ginti unhe alag karti hai: `aab` aur `aba` me 2 `a` hain, jabki `abb` aur `bab` me 2 `b`. Jo program sirf ye dekhta hai ki kaunse letters aaye, wo yahan 4 bolta hai. Call `ab` me phir wahi letters hain par wo chhota hai, to jawab 0 hai.

**Example 3:** wall `tea eat tea ate tae`, calls `eat tea e` → `5 5 0`.

**Kyun ye example?** `tea` 2 baar likha hai aur use 2 baar ginna hai. Har wall word `eat` ka anagram hai, to jawab khud `n` hai. `e` kisi se nahi milta.

Chalo Example 1 par index 0 se, seedhe tareeke se shuru karte hain: bole gaye word `naps` ko har wall word se milao. 2 words milaane ke liye dono ke letters sort karo aur dekho ki nateeje barabar hain ya nahi.

- `naps` sorted `anps` hai.
- Wall word 1, `pans`, sorted `anps`. Barabar. Ginti 1.
- Wall word 2, `snap`, sorted `anps`. Barabar. Ginti 2.
- Wall word 3, `naps`, sorted `anps`. Barabar. Ginti 3.
- Wall word 4, `span`, sorted `anps`. Barabar. Ginti 4.
- Wall word 5, `pan`, sorted `anp`. Barabar nahi.

Jawab 4. Phir `nap` (sorted `anp`) sirf `pan` se milta hai: jawab 1. Phir `pass` (sorted `apss`) kisi se nahi milta: jawab 0.

Dekho humne kya kiya: `pans`, `snap`, `naps` aur `span` ko har call ke liye phir se sort kiya. Aur har baar wo sab ek hi text ban gaye, `anps`.

Observations:

- **Letters sort karne se har word ko uske group ka ek "naam" mil jaata hai.** `naps` ke saare anagrams sort hokar `anps` bante hain, aur koi aur word nahi banta. Do words theek tab anagrams hain jab unki sorted copies barabar hon.
- **Calls ke beech wall nahi badalti.** To wall words ke naam ek baar nikaale ja sakte hain, `q` baar nahi.
- **Hume wall words khud nahi chahiye, sirf ye ki har naam ke kitne hain.** "Kitne wall words ka naam `anps` hai?" ek counting map ka sawaal hai.
- **Dohraav ginti se sambhal jaata hai.** 2 baar likha `tea` `aet` ki ginti me 2 jodta hai.

### Brute force

Seedha tareeka har bole gaye word ko har wall word se milaata hai:

```
for each called word c:
    count = 0
    for each wall word w:
        if sorted(w) == sorted(c): count = count + 1
    print count
```

Ye saaf taur par sahi hai: ye har wall word jaanchta hai, aur dohraav ginta hai kyunki har likhi copy apna alag wall word hai. Ye hamara `brute.py` hai.

Ye kitna slow hai? `q` calls aur `n` wall words hain, to `n · q` tulna. `n = q = 10^5` par ye **10^10 tulna** hai, har ek kuch letters dekhti hai. Agar har wall word ko pehle se sirf ek baar sort karein, tab bhi 10^10 string tulna C++ me das-bees seconds leti hai, aur limit 1 second hai. Humne theek wahi program apne sabse bade test par time kiya: 10 seconds baad bhi chal raha tha. Chhote tests par ye accha checker hai.

> **Note:** Kaam ko aise gino: "andar wali line kitni baar chalti hai?" Yahan wo `n · q` hai. Jab `n` aur `q` dono 10^5 ho sakte hain, to 2 limits ka guna ek line likhne se pehle hi chetaavni hai.

### Optimal

Observations idea pehle hi de chuke hain. Har word ko ek **key** do: ek value jo uske saare anagrams share karein aur koi aur word nahi. Phir:

1. Har wall word ki key nikaalo aur hash map me `seen[key]` me 1 jodo.
2. Har bole gaye word ki key nikaalo aur `seen[key]` print karo, ya 0 agar key map me nahi.

Acchi key kya hai? Chapter 2 vikalp deta hai.

- **Sorted copy.** `naps` → `anps`. Anagrams ke liye barabar, warna alag, kyunki sorting har letter aur uski ginti rakhti hai aur sirf kram phenkti hai. `L` lambai ke word ke liye iska kharch `O(L log L)` hai.
- **26 counts.** `naps` → 1 `a`, 0 `b`, ..., 1 `n`, ..., 1 `p`, ..., 1 `s`, ... Iska kharch `O(L + 26)` hai: ginne ke liye 1 pass, phir likhne ke liye 26 numbers. Lambe words ke liye ye tez key hai, aur swaabhaavik hai kyunki hum jaante hain alphabet me theek 26 letters hain.

**Ye sahi kyun hai?** Ek key doosri key ke barabar theek tab hai jab 2 words me har letter ki ginti same ho, jo anagram ki definition hai. To `seen[key]` theek utne wall words hain jitne bole gaye word ke anagram group me hain, dohraav samet, kyunki har likhi copy ne 1 joda.

Chalo Example 1 ko sorted key se chalaate hain:

- `pans` jodo → `anps`: `seen = {anps: 1}`.
- `snap` jodo → `anps`: `{anps: 2}`.
- `naps` jodo → `anps`: `{anps: 3}`.
- `span` jodo → `anps`: `{anps: 4}`.
- `pan` jodo → `anp`: `{anps: 4, anp: 1}`.
- Call `naps` → `anps`: 4 print karo.
- Call `nap` → `anp`: 1 print karo.
- Call `pass` → `apss`: map me nahi, 0 print karo.

Wahi `4 1 0`, par har wall word ko ek hi baar dekha gaya.

Ab lalchaane wale galat raaste. Har ek aisi key hai jo **bahut kamzor** hai: anagrams ko barabar keys milti hain, par kuch aise words ko bhi jo anagrams nahi.

**Galat raasta 1: letters ka set.** "Anagrams same letters use karte hain", to key letters ka sorted set ho sakti hai: `naps` → `anps`. Example 1 par ye chalta hai. **Par ye galat jawab deta hai!** Example 2 par `aab`, `abb`, `bab` aur `aba` sabko key `ab` milti hai, to call `aab` 2 ki jagah 4 print karti hai, aur call `ab` ko bhi key `ab` milti hai aur wo 0 ki jagah 4 print karti hai. Seekh: key ko har letter ka **kitna** yaad rakhna hai, sirf **kaunsa** nahi.

**Galat raasta 2: letter codes ka jod.** Character codes jodo, shayad lambai ke saath: anagrams ka jod same hota hai, aur ye 1 sasta number hai. Par `ad` aur `bc` dono ka jod `97 + 100 = 98 + 99 = 197` hai aur lambai same, aur wo anagrams nahi. Jod ek **saaraansh** hai, aur alag words ek saaraansh share kar sakte hain. Key **sateek** honi chahiye: barabar keys sirf anagrams ki.

**Galat raasta 3: 26 counts ko chipka dena.** Ye sahi idea hai, likhne ki galti ke saath. Agar counts ko bina separator ke text banaya, to counts `a = 1, b = 11` bante hain `1` phir `11`, yaani `111` ke baad 24 zeros, aur counts `a = 11, b = 1` bante hain `11` phir `1`, wo bhi `111` ke baad 24 zeros. Words `abbbbbbbbbbb` aur `aaaaaaaaaaab` ko same key milti hai. Ilaaj hai har count ke baad separator, jaise `1#11#0#...`, ya Java ka `Arrays.toString(counts)`, jo `[1, 11, 0, ...]` likhta hai.

> **Note:** Key saath wali cheezon ke liye barabar honi chahiye, aur alag cheezon ke liye alag. "Alag" wala hissa jaan-boojhkar test karo: 2 aise words dhoondho jo anagrams nahi aur dekho ki key unhe alag karti hai. Jod aur set is test me fail hote hain; chipke numbers tab fail hote hain jab koi count 10 tak pahunche.

**C++: separators ke saath 26 counts ki key, aur ek `unordered_map`.**

```cpp
string keyOf(const string& w) {
    int counts[26] = {0};
    for (char c : w) counts[c - 'a']++;
    string key;
    for (int i = 0; i < 26; i++) {
        key += to_string(counts[i]);
        key += '#';
    }
    return key;
}

unordered_map<string, int> seen;
for (int i = 0; i < n; i++) {
    string word;
    cin >> word;
    seen[keyOf(word)]++;
}
for (int j = 0; j < q; j++) {
    string call;
    cin >> call;
    auto it = seen.find(keyOf(call));
    cout << (it == seen.end() ? 0 : it->second) << "\n";
}
```

Calls ke liye hum `find` use karte hain, `seen[keyOf(call)]` nahi: `[]` operator har us call ke liye ginti 0 wali nayi key daal deta jiska koi anagram nahi. Jawab phir bhi sahi rehta, par map bekaar me badhta.

**Java: key ke roop me `Arrays.toString`, aur ek `HashMap`.**

```java
static String keyOf(String w) {
    int[] counts = new int[26];
    for (int i = 0; i < w.length(); i++) counts[w.charAt(i) - 'a']++;
    return Arrays.toString(counts);
}

HashMap<String, Integer> seen = new HashMap<>();
for (int i = 0; i < n; i++) seen.merge(keyOf(in.next()), 1, Integer::sum);
StringBuilder out = new StringBuilder();
for (int j = 0; j < q; j++) {
    out.append(seen.getOrDefault(keyOf(in.next()), 0)).append('\n');
}
System.out.print(out);
```

Key `String` honi chahiye, khud `int[]` nahi: same contents wale 2 alag arrays `HashMap` me alag keys hain, kyunki arrays identity se compare hote hain. Ye usi seekh ka Java roop hai, key ko value se compare hona chahiye.

## Code likho

Agar key aur map saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya key har letter ki ginti rakhti hai, sirf ye nahi ki kaunse letters aaye?
- Agar key counts se bana text hai, to kya har count ke baad separator hai?
- Kya dohraaye gaye wall words har baar 1 jodte hain?
- Kya bina anagram wala bola gaya word 0 print karta hai, gaayab key par crash kiye bina?
- Kya output har bole gaye word ki 1 line hai, buffer me banaya hua taaki 10^5 lines tezi se print hon?

[[code-tabs]]

Sabhi 5 programs wall words ki keys ek baar banaate hain aur unhe ginte hain. Python sorted copy use karta hai, `"".join(sorted(word))`: chhoti string ko sort karna Python ke C code ke andar chalta hai, to tez hai, aur key padhne me aasan hai. C++ aur JavaScript separator ke saath 26 counts likhte hain, aur Java `Arrays.toString` use karta hai. C ki library me hash map nahi hai, to wo har word ke letters sort karta hai (26 letters par counting sort), wall keys sort karta hai, aur har call ki key ko 2 binary searches se ginta hai: alag auzaar, wahi key wala idea.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur map ko bharte dekhte hain, phir calls ke jawab.

[[visual:anagram-roll-call-dry-run]]

Pehle 4 wall words sab key `anps` par girte hain, aur `pan` apni key `anp` shuru karta hai. Phir har call ka kharch 1 lookup hai: 4, 1 aur 0.

**Time complexity:** Count key ke saath O(total length · 26), kyunki har word 1 pass me gina jaata hai aur uski key me 26 numbers hain; sorted key ke saath O(total length · log L). Har hash map operation average me O(1) hai, plus key hash karne ka kharch. Hamari limits par ye kuch million kadam hain, brute force ke 10^10 ke muqaable.

**Space complexity:** Words aur map ke liye O(total length): zyada se zyada `n` alag keys rakhi jaati hain.

Dilchasp observations:

- **Key "kya ye 2 ek hi kism ke hain?" ko "kya ye 2 barabar hain?" me badal deti hai.** Barabari hi wo cheez hai jiske liye hash maps bane hain.
- **Ek baar taiyaar karo, kai baar jawab do.** Wall ek baar process hoti hai; har call 1 key aur 1 lookup hai.
- **Acchi key sateek hoti hai, sirf milti-julti nahi.** Set aur jod saste saaraansh hain, aur saaraansh takraate hain.
- **Key ko text me likhne ke liye separators chahiye** jab bhi kisi hisse me 1 se zyada digit ho sakta ho.
- **Gaayab key ka matlab 0.** `find`, `get` ya `getOrDefault` use karo, insert nahi.

Humne kaise test kiya:

- Brute force, har jodi ki sorted copies milaakar, ne har chhota test jaancha.
- Same letters par alag ginti wale words (`aab`, `abb`, `ab`) set key ko pakadte hain.
- `ad` aur `bc` jaisi jodiyan, aur 3 ya 4 letters ke random words, jod wali key ko pakadte hain.
- Aise words jinme 1 letter 10 se 12 baar aata hai bina separator chipke counts ko pakadte hain.
- Dohraaye wall words, wall par maujood calls, aur doosri lambai ki calls.
- 3-letter words ke saath `n = q = 10^5` har-jodi wale program se 10^10 tulna karwata hai.
- `3 · 10^5` letters ka 1 word, aur aise tests jahan har jawab `n` hai ya har jawab 0.

Aam galtiyan:

- Key ke roop me letters ka set ya jod use karna.
- Counts bina separators ke likhna.
- Java me array ko map key banana.
- Har bole gaye word ko har wall word se milaana.
- Har call ke liye `seen[key]` se key daalna aur phir padhna, ya gaayab key par crash hona.
- Output ek baar banaane ki jagah 10^5 baar `endl` ya `System.out.println` se print karna.

Is chapter ke related problems: `anagram-shelves` (anagrams ko groups me daalo aur groups print karo), `ledger-line-number-sum` (ek aur problem jahan token ki definition hi sab kuch hai), aur `mirror-word-couples` (words se unke ulte saathiyon tak ek map, ek mushkil jodi wala problem).

Interview follow-ups:

- **Agar words me capital letters, digits ya koi bhi characters ho sakte hain to?** 26-count key ab sab kuch nahi dhakti. Sorted copy use karo, ya character se ginti ka map, ek tay kram me likha hua.
- **Agar calls ke beech wall badalti hai (words judte aur hat-te hain) to?** Wahi map rakho: badle word ki key par 1 jodo ya 1 ghataao. Har badlaav ab bhi O(L) hai.
- **Agar ginti ki jagah milne wale wall words print karne hon to?** Har key ke liye ginti ki jagah positions ki list rakho. Tab output bada ho sakta hai, to uska size bhi kharch ka hissa hai.
- **Agar words bahut bade hain aur chhoti key chahiye to?** Counts ka hash, jaise polynomial ya har letter ki ek random value jodkar, chhoti key deta hai, par takraav sambhav ho jaate hain; ek mazboot random hash unhe bahut kam sambhav banata hai.
- **Wall me anagrams ke saare groups kaise dhoondhoge?** Usi key se group karo; wo `anagram-shelves` hai.

**Revision card:** key = sorted copy ya separators ke saath 26 counts; wall keys ko hash map me ek baar gino; har call = 1 key + 1 lookup, na mile = 0; O(total length · 26); kabhi set, jod ya chipke counts nahi.

**Jab kai sawaal poochhein "kaunse ek hi kism ke hain?", to us kism ki ek sateek key dhoondho, keys ek baar gino, aur har sawaal ek akela lookup ban jaata hai.**
