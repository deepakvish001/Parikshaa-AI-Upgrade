## Samasya

**Ek strip `s` aur ek word `p` diye gaye hain, dono lowercase letters me. `s` ki `|p|` length wali un windows ko gino jinke letters `p` ka rearrangement hain, aur wo position (1 se) print karo jahan pehli shuru hoti hai, ya agar koi nahi to `0 -1`.**

```
Input:
rtaarttar
tar

Output:
3 1
```

Word `tar` me 3 letters hain, to hum strip me lagataar 3 letters ka har block dekhte hain. Aise 7 hain: `rta`, `taa`, `aar`, `art`, `rtt`, `tta` aur `tar`. Block `tar` ka jumble tab hai jab usme theek 1 `t`, 1 `a` aur 1 `r` ho. Ye position 1 par `rta`, position 4 par `art` aur position 7 par `tar` ke liye sach hai. To 3 windows hain, aur pehli position 1 par shuru hoti hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki poochha kya gaya hai.

Statement ko tod kar dekho:

- **Window `s` ke `|p|` lagataar letters hai.** `n = |s|` aur `m = |p|` likho. Windows positions 1, 2, ..., `n − m + 1` par shuru hoti hain. Windows overlap karti hain: position 1 wali aur position 2 wali window `m − 1` letters share karti hain.
- **Jumble matlab wahi letters, utni hi baar.** Order maayne nahi rakhta. `art` `tar` ka jumble hai. `taa` nahi hai: usme 2 `a` hain aur koi `r` nahi.
- **Hum windows ginte hain, alag words nahi.** Agar same jumble 3 positions par aaye, to wo 3 windows hain.
- **Hum pehla start bhi print karte hain.** Positions 1 se gini jaati hain.
- **Agar koi window hi nahi, to `0 -1` print karo.** Isme `m > n` wala case bhi aata hai, jab length `m` ki koi window nahi hoti.

To 2 words theek tab ek doosre ke jumble hain jab **har letter dono me utni hi baar aaye**. Yahi chaabi wali baat hai. Ye order ke sawaal ko counts ke sawaal me badal deti hai.

Hal pata nahi, par dhaancha pata hai:

```
count the letters of p -> slide a window of length m along s, keeping its letter counts -> each time the counts are equal, count the window -> print count and first start
```

> **Note:** "Jumble", "rearrangement" aur "anagram" yahan sab ek hi baat hain: 2 words ke letter counts same hain. Jab bhi koi problem "kisi bhi order me" kahe, counts ke baare me socho. Letters ginna wahi hai jo hash map, ya 26 letters ke liye ek chhota array, sabse achha karta hai.

### Input ke sawaal

- Strings kitni lambi? **Har ek 1 se 2 · 10^5 tak.** Agar `m` lagbhag `n / 2` ho, to lagbhag 10^5 letters ki lagbhag 10^5 windows hain. Har window ka har letter dekhna lagbhag 10^10 steps hai. Ye bahut dheema hai. Hume O(n + m) ke kareeb kuch chahiye.
- Kaunse letters? **Sirf `a` se `z`.** To sirf 26 possible letters hain, aur window ke letter counts 26 numbers ke array me aa jaate hain.
- Kya `p` `s` se lamba ho sakta hai? **Haan.** Tab koi window nahi, aur jawab `0 -1` hai.
- Ginti kitni badi ho sakti hai? Zyada se zyada `n − m + 1`, to zyada se zyada 2 · 10^5. Ye `int` me aati hai, par aadat ke liye hum ise 64-bit variable me rakhte hain.

### Output ke sawaal

- Kya print karna hai? **2 numbers**: ginti aur pehla start, ya `0 -1`.
- Kya ye unique hai? **Haan.** Ginti 1 number hai, aur pehla start tay hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle chhote cases haath se dekhte hain.

**Example 1:** `s = rtaarttar`, `p = tar` → `3 1`.

**Kyun ye example?** 3 matching windows faili hui hain: shuru me, beech me aur end me. Unke beech windows `taa`, `aar`, `rtt` aur `tta` me sahi letters galat maatra me hain. Jo tareeka sirf ye check kare ki "kya window `p` ke letters use karti hai?" wo inhe bhi gin lega. Counts hi maayne rakhte hain.

**Example 2:** `s = adbcda`, `p = bc` → `1 3`.

**Kyun ye example?** Ye ek lalchaane wala shortcut dikhata hai jo fail hota hai. Windows `ad` aur `da` ka letter codes ka **sum** `bc` jitna hi hai: `a + d = 97 + 100 = 197` aur `b + c = 98 + 99 = 197`. Jo tareeka sums compare kare, wo sochta hai ki ye match karti hain. Par `ad` `bc` ka jumble nahi hai. Sirf position 3 wali window hai.

**Example 3:** `s = ab`, `p = abc` → `0 -1`.

**Kyun ye example?** Word strip se lamba hai. Koi window hai hi nahi. Program ko `0 -1` print karna chahiye aur `s` ke end ke aage padh kar crash nahi hona chahiye.

### Brute force

Seedha tareeka: har start ke liye window ke letters shuru se gino aur 26 counts ko `p` ke counts se compare karo.

```
need = letter counts of p
count = 0, first = -1
for start in 1 .. n - m + 1:
    have = letter counts of s[start .. start + m - 1]
    if have == need:
        count += 1
        if first == -1: first = start
print count, first
```

Ye sahi kyun hai? Ye har window ko theek ek baar dekhta hai, aur 2 words theek tab jumble hain jab unke counts barabar hon. To ye theek sahi windows ginta hai, aur jo pehli milti hai uska start sabse chhota hai.

Ye kitna fast hai? Ek window ginne me `m` steps lagte hain, aur `n − m + 1` windows hain. Ye `(n − m + 1) · m` hai, jo tab sabse bada hai jab `m` lagbhag `n / 2` ho: `n = 2 · 10^5` ke liye lagbhag 10^5 · 10^5 = 10^10 steps. Bahut dheema. Ek aur brute force har window ko sort karta hai aur sorted word se compare karta hai. Wo aur bhi dheema hai: har window `m log m`. Ginti wala brute force hum chhote tests check karne ke liye rakhte hain.

### Optimal

**Step 1: 26 counts ka array ek map hai.** Is chapter me hum key se count tak ke hash maps use karte hain. Yahan keys letters hain, aur wo sirf 26 hain. To hum ek array `have[26]` use kar sakte hain, jahan `have[0]` `a` ki ginti hai, `have[1]` `b` ki ginti, aur aage aise hi. Letter `ch` index `ch − 'a'` par jaata hai. Ye array ek **perfect hash map** hai: har key ka apna slot hai, koi collision nahi, aur har lookup 1 step hai. `unordered_map<char, int>` bhi chalega, par wo dheema hai aur zyada dhyaan maangta hai, jaisa hum dekhenge.

**Step 2: window slide karo.** Paas paas ki 2 windows lagbhag same hain. Position `l + 1` se `l + m` tak ki window position `l` se `l + m − 1` tak ki window hai, left ka letter `s[l]` minus, right ka letter `s[l + m]` plus. To hum har window shuru se nahi ginte. Hum current window ke liye `have` rakhte hain aur har step par 2 badlaav se use update karte hain: 1 letter andar aata hai, 1 letter bahar jaata hai.

`r` ko us letter ka index (0 se) maano jo andar aata hai. Tab:

- `s[r]` jodne ke baad window `s[r − m + 1 .. r]` honi chahiye, jiski length `m` hai.
- To jo letter bahar jaana chahiye wo `s[r − m]` hai, aur sirf tab jab `r ≥ m`. `r < m` ke liye window abhi bhar rahi hai.
- Hum window tab check kar sakte hain jab `r ≥ m − 1`, yaani jab usme `m` letters hon.
- Window index `r` par khatam hoti hai aur index `r − m + 1` par shuru hoti hai, jo 1 se ginne par position `r − m + 2` hai.

**Step 3: counter ke saath O(1) me compare karo.** Har slide ke baad hume poochhna hai: "kya `have` `need` ke barabar hai?" 26 numbers ke 2 arrays compare karne me 26 steps lagte hain. Yahan ye theek hai: 26 · 2 · 10^5 lagbhag 5 · 10^6 steps hai. Par ise 1 step banane ka ek badhiya tareeka hai, aur ye seekhne layak hai, kyunki bade alphabet ke saath 26 hazaaron ban jaata hai.

Ek counter `match` rakho = un letters `x` (26 me se) ki ginti jinme `have[x] == need[x]`. Window theek tab jumble hai jab `match == 26`. Jab 1 count badalta hai, sirf us letter ka status badal sakta hai. To:

```
change(x, delta):
    if have[x] == need[x]: match -= 1   # x was right; after the change it may not be
    have[x] += delta
    if have[x] == need[x]: match += 1   # x is right now
```

Badlaav se pehle, agar `x` sahi tha, hum use `match` se nikaal dete hain. Badlaav ke baad, agar `x` sahi hai, hum use waapas daal dete hain. Har case me `match` `x` ke liye sahi ho jaata hai, aur koi aur letter nahi badla. Shuru me `have` sab zeros hai, to `match` un letters ki ginti hai jo `p` me bilkul nahi aate.

Sab jod kar:

```
need = letter counts of p, have = 26 zeros
match = number of letters x with need[x] == 0
count = 0, first = -1
for r in 0 .. n-1:
    change(s[r], +1)
    if r >= m: change(s[r - m], -1)
    if r >= m - 1 and match == 26:
        count += 1
        if first == -1: first = r - m + 2
print count, first
```

Chalo ise Example 1, `s = rtaarttar`, `p = tar` par chalate hain. `need` me `t = 1`, `a = 1`, `r = 1` hai, aur baaki 23 letters ke liye 0. To shuru me `match = 23`.

- `r = 0`, andar `r`: `have[r]` 0 → 1, ab sahi. `match = 24`. Window bhari nahi.
- `r = 1`, andar `t`: sahi. `match = 25`. Window bhari nahi.
- `r = 2`, andar `a`: sahi. `match = 26`. Window `rta` bhari hai aur `match == 26`: ginti 1, aur `first = r − m + 2 = 2 − 3 + 2 = 1`.
- `r = 3`, andar `a`: `have[a]` 1 → 2, ab sahi nahi. `match = 25`. Bahar `s[0] = r`: `have[r]` 1 → 0, ab sahi nahi. `match = 24`. Window `taa`: nahi.
- `r = 4`, andar `r`: `have[r]` 0 → 1, sahi. `match = 25`. Bahar `s[1] = t`: `have[t]` 1 → 0, galat. `match = 24`. Window `aar`: nahi.
- `r = 5`, andar `t`: sahi. `match = 25`. Bahar `s[2] = a`: `have[a]` 2 → 1, phir se sahi. `match = 26`. Window `art`: haan, ginti 2.
- `r = 6`, andar `t`: `have[t]` 1 → 2, galat. `match = 25`. Bahar `s[3] = a`: `have[a]` 1 → 0, galat. `match = 24`. Window `rtt`: nahi.
- `r = 7`, andar `a`: sahi. `match = 25`. Bahar `s[4] = r`: galat. `match = 24`. Window `tta`: nahi.
- `r = 8`, andar `r`: sahi. `match = 25`. Bahar `s[5] = t`: `have[t]` 2 → 1, sahi. `match = 26`. Window `tar`: haan, ginti 3.

Hum `3 1` print karte hain. Sahi.

Ab Example 2, `s = adbcda`, `p = bc`, ye dekhne ke liye ki jahan sums nahi, wahan counts surakshit kyun hain. `need` me `b = 1` aur `c = 1` hai, to `match` 24 se shuru hota hai. Pehli window `ad` `a` aur `d` andar laati hai. Dono ka `need = 0` tha aur dono sahi the; ab dono ka count 1 hai aur dono galat hain. `match` gir kar 22 ho jaata hai, 26 se kaafi door. Counts dekh lete hain ki `ad` me galat letters hain, chahe uska sum `bc` jitna hi ho. Window `db` `a` aur `b` ko sahi kar deti hai, par `d` abhi bhi zyada hai aur `c` gayab hai: `match = 24`, nahi. Window `bc` me har count sahi hai: `match = 26`, position 3 par ginti 1. Windows `cd` aur `da` me phir `b` gayab hai. Hum `1 3` print karte hain.

**Ye sahi kyun hai?** Hum ek invariant saabit karte hain: index `r` ke updates ke baad `have` window `s[max(0, r − m + 1) .. r]` ke letter counts rakhta hai, aur `match` un letters `x` ki ginti hai jinme `have[x] == need[x]`.

- Loop se pehle window khaali hai, `have` sab zeros hai, aur `match` `need[x] = 0` wale letters ginta hai. Sach.
- Step `r` par hum `s[r]` jodte hain. Agar `r ≥ m`, to hum `s[r − m]` hataate hain, jo theek wahi letter hai jo pehle window `s[r − m .. r − 1]` ke left end par tha. To `have` `s[r − m + 1 .. r]` ke counts ban jaata hai. Har badlaav `match` ko sahi rakhta hai, jaisa upar dikhaya.

Jab `r ≥ m − 1`, window me theek `m` letters hain. Wo `p` ka jumble theek tab hai jab `have == need`, jo theek tab hai jab saare 26 letters sahi hon, jo `match == 26` hai. To loop har jumble window ko theek ek baar ginta hai, us pal jab uska aakhri letter andar aata hai. Windows apne start ke order me milti hain, to pehli mili window ka start sabse chhota hai.

Agar `m > n`, to `r ≥ m − 1` kabhi sach nahi hota, kuch nahi gina jaata, aur hum bina kisi special case ke `0 -1` print karte hain.

> **Note:** Letter `r − m` par hatao, `r − m + 1` par nahi. Jodne ke baad window `s[r − m + 1 .. r]` honi chahiye, to uske theek bahar wala letter, `s[r − m]`, hatana hai. Haath se 1 chhota example likhna, jaise `m = 3` aur `r = 3`, is tarah ka sawaal ek minute me suljha deta hai.

**Ye kitna fast hai?** `p` ginne me `m` steps lagte hain. Loop `n` steps leta hai, har ek me zyada se zyada 2 O(1) badlaav. To time O(n + m) hai, sabse bade test ke liye lagbhag 4 · 10^5 steps. Space 26 numbers ke 2 arrays hai, O(1).

**C++: `array<int, 26>`.**

```cpp
array<int, 26> need{}, have{};
for (char ch : p) need[ch - 'a']++;
int c = s[r] - 'a';
if (have[c] == need[c]) match--;
have[c]++;
if (have[c] == need[c]) match++;
```

`{}` ke saath `array<int, 26>` sab zeros se shuru hota hai. `std::array` ko `==` se bhi compare kiya ja sakta hai, to `have == need` simple 26-step check hota. Counter use 1 comparison se badal deta hai. `ios::sync_with_stdio(false)` ke baad `cin >> s >> p` se `std::string` me padhna kaafi fast hai.

**Java: `int[26]`.**

```java
int[] need = new int[26], have = new int[26];
for (int i = 0; i < m; i++) need[p.charAt(i) - 'a']++;
int c = s.charAt(r) - 'a';
if (have[c] == need[c]) match--;
have[c]++;
if (have[c] == need[c]) match++;
```

Java me naye `int` arrays 0 se shuru hote hain. `Arrays.equals(have, need)` 26-step check hota. Hum 2 lines `BufferedReader.readLine()` se padhte hain, jo 2 · 10^5 letters aaram se sambhalta hai.

**Agar asli map use karo to?** C++ me `unordered_map<char, int>` ya Java me `HashMap<Character, Integer>` ke saath counter wala tareeka waise hi chalta hai: `count`/`find` ya `getOrDefault` se padho, jab sirf dekhna ho to `m[key]` se kabhi nahi. Par agar tum 2 poore maps ko `==` ya `equals` se compare karo, to ek jaal hai. Jab koi letter window se jaata hai, uska count 0 tak gir sakta hai. Tab map me wo key value 0 ke saath rehti hai, jabki `need` me wo key hai hi nahi. Counts same hone par bhi maps alag dikhte hain. To poore-map comparison ke saath, count 0 hone par key erase karni padti hai. Array me ye dikkat nahi: gayab letter bas uske slot me ek 0 hai. Java me har `Character` key aur `Integer` count box hota hai, jo `int[26]` se dheema hai, par 2 · 10^5 steps ke liye theek hai.

**Python aur JavaScript.** Python strings ko bytes ki tarah padhta hai, to `s[r]` pehle se ek number hai aur `s[r] − 97` index hai. JavaScript `charCodeAt` use karta hai. Dono 26 counts ki plain lists use karte hain.

**C.** Wahi 26 counts aur counter plain arrays me, strings 200005 characters ke fixed buffers me.

### Lalchaane wale galat mod

**Galat mod 1: jaane wala letter hatana bhool jaana.** Jodne wala hissa likh kar hatane wala bhool jaana aasaan hai:

```java
have[s.charAt(r) - 'a']++;
if (r >= m - 1 && Arrays.equals(have, need)) count++;
```

**Lekin ye galat jawab deta hai!** Pehli window ke baad `have` badhta hi rehta hai. Wo window ke nahi, poore prefix `s[0 .. r]` ke counts rakhta hai. Example 1 par pehli window `rta` match karti hai, par uske baad `have` me `m` se zyada letters hain aur wo phir kabhi `need` ke barabar nahi hota. Program `3 1` ki jagah `1 1` print karta hai.

**Galat mod 2: 1 step der se hatana.** Ek aur chhoti chook: hatane ke liye `if (r >= m)` ki jagah `if (r > m)` likhna. `r = m` par kuch nahi hatta, to window `m + 1` letters rakhti hai, aur baaki walk me wo 1 letter lambi hi rehti hai. Sirf sabse pehli window, jo `r = m − 1` par check hoti hai, kabhi match kar sakti hai. Example 1 par ye `1 1` print karta hai. Example 2 par ye `0 -1` print karta hai, kyunki wahan pehli window `ad` match nahi karti.

**Galat mod 3: letter sum jaisa kamzor "hash" compare karna.** Ek lalchaane wala shortcut hai ki har window ke liye 1 number rakho, uske letter codes ka sum, aur use `p` ke sum se compare karo. Ye har step O(1) hai aur bahut chhota. Ye galat bhi hai. Example 2 par `ad`, `bc` aur `da` sab ka sum 197 hai, to ye `1 3` ki jagah `3 1` print karta hai. Sum window ka ek **hash** hai: ek number jo letters ke barabar multisets ke liye barabar hota hai. Par alag multisets ka hash same ho sakta hai. Ye collision hai, aur yahan collisions se takraana aasaan hai. Product, XOR, ya squares ka sum, sab me collisions hain. 26 counts poori jaankari hain, aur unhe compare karna exact hai. Baad ke chapters bahut kam collisions wale hashes dikhate hain, aur ye bhi ki bache hue collisions kaise sambhalein.

**Galat mod 4: har window sort karna.** Sorting exact check deta hai: 2 words tab jumble hain jab unke sorted roop barabar hon. Par har window sort karne me `m log m` lagta hai, aur `n − m + 1` windows hain. `n = 2 · 10^5` aur `m = 10^5` ke liye ye lagbhag 10^5 · 10^5 · 17 steps hai. Ye TLE deta hai.

> **Note:** Fixed-size window ke 2 hisaab-kitaab wale rules hain: har step right par jodo, aur window bharne ke baad left se hatao. 2 conditions likho, hatane ke liye `r >= m` aur check ke liye `r >= m - 1`, aur unpar bharosa karne se pehle unhe ek chhote example par test karo.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `need` aur `have` 26 counts hain, 0 se shuru?
- Kya `match` `need[x] == 0` wale letters ki ginti se shuru hota hai?
- Kya har badlaav "agar sahi, `match −= 1`; badlo; agar sahi, `match += 1`" karta hai?
- Kya hatne wala letter `s[r − m]` hai, sirf jab `r ≥ m`?
- Kya window sirf tab check hoti hai jab `r ≥ m − 1`?
- Kya start `r − m + 2` print hota hai, 1 se gin kar?
- Kya `m > n` bina end ke aage padhe `0 -1` deta hai?

[[code-tabs]]

C++ aur Java code line by line milte hain: `p` gino, `match` set karo, phir 1 loop jo naya letter jodta hai, window bharne par purana hatata hai, aur match ginta hai. C++ `array<int, 26>` use karta hai aur Java `int[26]`. Python bytes padhta hai, JavaScript `charCodeAt` use karta hai, aur C plain arrays.

> **Note:** Jab keys ek chhoti jaani pehchaani range hon, jaise lowercase letters ya digits, to 26 ka array sabse achha map hai. Jab keys badi ya anjaan hon, jaise 10^9 tak ki ids ya koi bhi Unicode text, to `unordered_map` ya `HashMap` use karo.

## Jaancho aur seekho

Chalo code ko `s = cbabca`, `p = abc` par chalate hain. Counts ko ek baar me 1 letter badalte dekho, aur `match` ko teen baar 26 tak pahunchte.

[[visual:jumble-dry-run]]

Pehle 3 letters window `cba` bharte hain, aur `match` 26 tak pahunchta hai: ginti 1, position 1 par. Phir `a` andar aata hai aur `c` bahar jaata hai: `bab` me 2 `b` hain, nahi. Phir `c` andar aata hai aur `b` bahar jaata hai: `abc`, haan, ginti 2. Phir `a` andar aata hai aur `a` bahar jaata hai: `bca`, haan, ginti 3. Hum `3 1` print karte hain.

**Time complexity:** O(n + m). `p` ginna `m` steps hai, aur walk `n` steps, har ek me zyada se zyada 2 O(1) badlaav. Sabse bade test ke liye ye lagbhag 4 · 10^5 steps hain. Brute force ko lagbhag 10^10 tak chahiye.

**Space complexity:** O(1): 26 counts ke 2 arrays aur kuch numbers.

Dilchasp baatein:

- **Order ki problems count ki problems ban jaati hain.** "Same letters kisi bhi order me" counts ke baare me ek baat hai. Ek baar gin lo, to order gayab ho jaata hai.
- **Chhota array ek perfect map hai.** 26 keys ke liye hash karne ki zaroorat nahi: letter khud index hai.
- **Slide karo, dobara mat gino.** Paas paas ki windows 2 letters me alag hoti hain, to 2 updates `m` steps ka kaam badal dete hain.
- **Poori state nahi, ek summary track karo.** Counter `match` 26-step comparison ko 1 step bana deta hai. Yahi trick kisi bhi alphabet size ke liye chalti hai.
- **Hash jhooth bol sakta hai.** Barabar sums ka matlab barabar letters nahi. Asli counts compare karo, ya theek se samjho ki tumhara hash kitni baar collide kar sakta hai.

Humne ise kaise test kiya:

- Brute force, jo har window ko `Counter` se shuru se ginta hai, ne har chhota test check kiya.
- 2, 3 ya 4 letters wali chhoti strips me kai windows lagbhag jumble hain, 1 count ke farak se. Wo `match` ke galat updates pakadti hain.
- "Sumtrap" tests me word `bbb...b` hai aur strips `a`, `b` aur `c` se `ac`, `ca` aur `bb` jaise blocks me bani hain. Kai windows ka letter sum word jitna hai par wo jumble nahi. Wo letter-sum tareeka pakadte hain.
- 1 repeated letter ki strips aur word ko repeat karne wali strips har window ko match karwati hain. Wo letter hatana bhoolne wale code ko, aur 1 letter lambi window wale code ko pakadti hain, kyunki wo sirf pehli window ginte hain.
- `m = 10^5` aur `n = 2 · 10^5` wale planted tests, aur word repeat karne wale `m = 1000` ke tests, har window sort karna bahut dheema bana dete hain. Wo use TLE se pakadte hain.
- Jahan `p` `s` se lamba hai, jahan `p` poora `s` hai, aur jahan `m = 1` hai, aise tests window rules ke edges check karte hain.

Aam galtiyan:

- Window se jaane wala letter hatana bhool jaana.
- `s[r − m + 1]` hatana ya sirf `r > m` par hatana.
- Window bharne se pehle check karna.
- Start 0 se print karna, ya pehle ki jagah aakhri start print karna.
- Counts ki jagah letters ke sums, products ya XORs compare karna.
- Jin keys ka count 0 ho gaya unhe erase kiye bina poore maps compare karna.
- Jab `p` `s` se lamba ho tab crash hona.

Is chapter ke related problems: `anagram-groups-count` (words ko unke letter counts se group karo, wahi "jumble matlab barabar counts" idea) aur `mithai-box-flavours` (count map wali fixed-size window, wahi jodne-hatane ka hisaab).

Interview follow-ups:

- **Agar text me koi bhi characters ho sakte hon, sirf `a` se `z` nahi, to?** Bytes ke liye 256 counts ka array use karo, ya bade alphabet ke liye `unordered_map` ya `HashMap`. Counter wala tareeka wahi rehta hai. Size `A` ke array ke saath window tab match karti hai jab `match` 26 ki jagah `A` tak pahunche.
- **Agar sirf pehla nahi, har start print karna ho to?** Har baar jab `match` 26 tak pahunche, `r − m + 2` ko ek list me daalo, aur end me list ko 1 output string me print karo.
- **Agar window jumble se zyada se zyada `k` letters me alag ho sakti ho to?** `match` ki jagah saare letters par `|have[x] − need[x]|` ka sum rakho. Ye har update me 1 badalta hai, aur window tab kaafi paas hai jab sum zyada se zyada `2k` ho.
- **Agar dhoondhne ke liye kai words hon, sab same length ke, to?** Har word ke 26 counts ko ek key me badlo, jaise ek string ya tuple, aur unhe ek hash set me daalo. Phir har window ke counts ko usi tarah ki key me badlo aur set me dhoondho. Key banane me har window 26 steps lagte hain, jo theek hai.
- **Agar koi hash todne ke liye input banaye to?** Ye ek baad ke chapter ka anti-hash topic hai. Yahan 26 counts ke array me koi hash nahi aur koi collision bhi nahi.

**Revision card:** 2 words tab jumble hain jab unke letter counts barabar hon; length `m` ki window ke liye `have[26]` rakho; har step `s[r]` jodo, aur jab `r ≥ m` ho to `s[r − m]` hatao; `match` = sahi count wale letters rakho, "agar sahi, −1; badlo; agar sahi, +1" se update; jab `r ≥ m − 1` aur `match == 26` ho to gino; start = `r − m + 2`; O(n + m).

**"Kisi bhi order" ko counts me badlo, window ko 1 letter andar aur 1 letter bahar ke saath slide karo, aur ek counter ko batane do ki kab saare 26 counts milte hain.**
