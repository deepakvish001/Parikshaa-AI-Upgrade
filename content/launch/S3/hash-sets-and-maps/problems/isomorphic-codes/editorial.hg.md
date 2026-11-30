## Samasya

**Barabar length ke words `s` aur `t` ki har jodi ke liye tay karo ki kya koi letter rule `s` ko `t` me badal deta hai. Rule har letter ko 1 letter par bhejta hai, aur 2 alag letters ko kabhi same letter par nahi bhejta.**

```
Input:
4
mama papa
nanak lilim
abc xxy
aab bxx

Output:
YES
YES
NO
NO
```

`m → p, a → a` `mama` ko `papa` banata hai. `n → l, a → i, k → m` `nanak` ko `lilim` banata hai. `abc` aur `xxy` ke liye `a` aur `b` dono ko `x` banna padega, jo rule nahi kar sakta. `aab` aur `bxx` ke liye `aab` ke pehle 2 letters barabar hain, par `bxx` ke pehle 2 letters nahi, to koi rule kaam nahi karta.

## Samasya samjho

Turant code par mat koodo. Letter rule ke 2 vaade hain, aur dono maayne rakhte hain.

- **Vaada 1: same letter hamesha same letter banta hai.** Agar `a` ek baar `x` banta hai, to har jagah `x` banta hai.
- **Vaada 2: 2 alag letters kabhi same letter nahi bante.** Agar `a` `x` banta hai, to koi aur letter `x` nahi ban sakta.

Rule kisi letter ko khud par bhej sakta hai, aur 2 letters ko swap kar sakta hai, jaise `a → b` aur `b → a`. Jo letters `s` me nahi aate wo bilkul maayne nahi rakhte.

Dono vaadon ko ek saath kehne ka ek saaf tareeka hai. 2 positions `i` aur `j` dekho. Vaada 1 kehta hai: agar `s[i] == s[j]`, to `t[i] == t[j]`. Vaada 2 ulta kehta hai: agar `t[i] == t[j]`, to `s[i] == s[j]`. Saath me: **`s[i] == s[j]` theek tab jab `t[i] == t[j]`.** Doosre shabdon me, `s` aur `t` me repeats ka same **pattern** hai. `mama` aur `papa` dono ka pattern "1st, 2nd, 1st, 2nd" hai.

To sawaal ye hai: kya `s` aur `t` ki shape same hai? Isiliye aise words ko **isomorphic** kehte hain, ek shabd jiska matlab "same shape" hai.

Hal pata nahi, par dhaancha pata hai:

```
for each pair (s, t):
    walk both words together, remember which letter goes to which -> any clash? NO : YES
```

> **Note:** Dono vaadon wala rule **1-to-1** rule hai, jise use hue letters ke beech bijection bhi kehte hain. Sirf vaada 1 ek function deta hai. Vaada 2 jodta hai "koi 2 letters target share nahi karte".

### Input ke sawaal

- Kitni jodiyan? **1 se 10^4 tak.**
- Word kitna lamba? **1 se 10^5 letters,** aur `s` aur `t` ki length hamesha same hai.
- Kul kitna? **Saare words `s` ki kul length zyada se zyada 4 · 10^5 hai.** To poora input 1 MB se kam hai, aur har jodi par O(L) check fast hai.
- Kaunse letters? **Sirf lowercase English letters,** to har taraf zyada se zyada 26 alag letters.

### Output ke sawaal

- Kitni lines? **Har jodi ki 1,** `YES` ya `NO`, input ke order me.
- Kya jawab unclear ho sakta hai? **Nahi.** Rule ya to hai ya nahi.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch jodiyan haath se check karte hain.

**Example 1:** `mama papa` → YES, `nanak lilim` → YES, `abc xxy` → NO, `aab bxx` → NO.

**Kyun ye example?** 2 NO jodiyan 2 alag tareekon se fail hoti hain. `abc xxy` sirf vaada 2 todta hai: `abc` ke har letter ka 1 target hai, par `a` aur `b` use share karte hain. `aab bxx` turant vaada 1 todta hai: `a` pehle `b` se milta hai aur phir `x` se. Zyadatar galat hal in 2 kismon me se sirf 1 pakadte hain.

**Example 2:** `xyz xyz` → YES, `abab baba` → YES, `q z` → YES.

**Kyun ye example?** Ye dikhata hai ki rule kya **kar sakta** hai. Letter jaisa hai waisa reh sakta hai. 2 letters swap ho sakte hain. 1 letter ka word hamesha 1 letter ke kisi bhi doosre word me badal sakta hai. Jo hal zyada sakht ho, jaise jo chahe ki `s` aur `t` same letters use karein, wo yahan fail hota hai.

**Example 3:** `ccd eef` → YES, `ccd efe` → NO.

**Kyun ye example?** `eef` aur `efe` me same letters same counts ke saath hain, 2 e aur 1 f. Sirf letters ki jagah alag hai. To akele counts jawab tay nahi kar sakte.

Haath se humne kya kiya? Hum dono words par saath chale aur ek chhoti table rakhi: "`m` `p` par jaata hai, `a` `a` par jaata hai". Har baar jab koi letter dobara mila, humne check kiya ki wo dobara usi saathi se mila. Wo table ek map hai.

Observations:

- **Har position ek jodi (`s[i]`, `t[i]`) deti hai.** Rule me har aisi jodi honi chahiye.
- **Vaada 1 `s` letters se `t` letters tak ke map se check hota hai.** Agar `a` pehle se `x` se juda hai aur ab `y` se milta hai, to clash hai.
- **Vaada 2 ko doosra map chahiye, `t` letters se wapas `s` letters tak.** Agar `x` pehle se `a` se juda hai aur ab `b` se milta hai, to clash hai.
- **Agar koi position clash nahi karti, to 2 maps milkar rule hain.** To jawab YES hai.

### Brute force

Seedha tareeka pattern ki definition seedhe check karta hai. Har 2 positions `i < j` ke liye check karo ki `s[i] == s[j]` theek tab true ho jab `t[i] == t[j]` true ho.

```
for each pair (s, t):
    ok = true
    for i in 0 .. L-1:
        for j in i+1 .. L-1:
            if (s[i] == s[j]) != (t[i] == t[j]): ok = false
    print YES if ok else NO
```

Ye saaf taur par sahi hai. Ye 2 vaade 1 condition ki tarah likhe hain, har jodi positions par check kiye.

Par length L ke word me lagbhag L · L / 2 jodiyan positions hain. L = 10^5 ke liye ye words ki 1 jodi par 5 · 10^9 checks hain. Bahut slow. Phir bhi chhote words par achha checker hai.

### Optimal

Dono words par 2 maps ke saath ek baar chalo.

- `fwd` `s` ke letter ko `t` ke us letter par map karta hai jo use banna hai.
- `back` `t` ke letter ko `s` ke us letter par map karta hai jisse wo aaya.

Position `i` par, `a = s[i]` aur `b = t[i]` lo:

1. Agar `fwd` me pehle se `a` hai aur `fwd[a] != b`, to `a` ko 2 targets chahiye. **NO.**
2. Agar `back` me pehle se `b` hai aur `back[b] != a`, to 2 letters target `b` share karenge. **NO.**
3. Warna `fwd[a] = b` aur `back[b] = a` store karo, aur aage badho.

Agar walk bina clash ke khatam ho, **YES** print karo.

```
fwd = empty map, back = empty map
for i in 0 .. L-1:
    a = s[i], b = t[i]
    if a in fwd and fwd[a] != b: return NO
    if b in back and back[b] != a: return NO
    fwd[a] = b; back[b] = a
return YES
```

Chalo `nanak` aur `lilim` par chalate hain:

- i = 0: (n, l). Dono maps khaali hain. n → l aur l → n jodo.
- i = 1: (a, i). Dono taraf naya. a → i aur i → a jodo.
- i = 2: (n, l). `fwd[n]` l hai, match. `back[l]` n hai, match.
- i = 3: (a, i). Dono phir match.
- i = 4: (k, m). Dono taraf naya. k → m aur m → k jodo.

Koi clash nahi, to YES. Rule n → l, a → i, k → m hai.

Ab `abc` aur `xxy`:

- i = 0: (a, x). a → x aur x → a jodo.
- i = 1: (b, x). `fwd` me b nahi, to vaada 1 theek hai. Par `back[x]` a hai, b nahi. Clash: NO.

Aur `aab` aur `bxx`:

- i = 0: (a, b). a → b aur b → a jodo.
- i = 1: (a, x). `fwd[a]` b hai, x nahi. Clash: NO.

**Ye sahi kyun hai?** Agar walk ko clash milta hai, to rule ho hi nahi sakta. `fwd` me clash ka matlab `s` ka 1 letter `t` ke 2 alag letters se milta hai, jo vaada 1 todta hai. `back` me clash ka matlab `s` ke 2 alag letters `t` ke 1 letter se milte hain, jo vaada 2 todta hai. Agar walk ko koi clash nahi milta, to `fwd` khud ek rule hai. `s` ke har letter ka theek 1 target hai, to vaada 1 tikta hai. Aur agar 2 letters `a` aur `c` ka same target `b` hota, to `back[b]` unme se 1 par set hota aur phir doosre se milta, jo ek clash hai jo humein nahi mila. To vaada 2 bhi tikta hai, aur `s` par `fwd` lagane se position by position `t` milta hai.

**C++: 2 `unordered_map<char, char>`.**

```cpp
auto f = fwd.find(a);
if (f != fwd.end() && f->second != b) return false;
auto g = back.find(b);
if (g != back.end() && g->second != a) return false;
fwd[a] = b;
back[b] = a;
```

Hum `find` se padhte hain, `fwd[a]` se nahi. Yahan missing letter par `fwd[a]` use character 0 ke saath insert kar deta, aur check `fwd[a] != b` har naye letter ke liye true hota, to har jodi NO kehti. `fwd[a] = b` se likhna theek hai, kyunki hum link store karna chahte hain.

**Java: 2 `HashMap<Character, Character>`.**

```java
Character f = fwd.get(a);
if (f != null && f.charValue() != b) return false;
Character g = back.get(b);
if (g != null && g.charValue() != a) return false;
fwd.put(a, b);
back.put(b, a);
```

Jab letter ka abhi koi link nahi, `get` `null` return karta hai, to hum pehle `null` test karte hain. Values `Character` objects hain. Hum unhe `charValue()` se `char` values ki tarah compare karte hain. 2 `Character` objects ko `==` se compare karna references compare karta hai, jo chhoti values ke liye chal jaata hai kyunki Java unhe cache karta hai, par ye buri aadat hai jo `Integer` aur `Long` keys ke saath toot-ti hai.

> **Note:** Sirf 26 letters ke saath, size 26 ke 2 arrays 2 maps ka kaam kar sakte hain, aur wo fast hain. C reference theek yahi karta hai. Hash map general auzaar hai: ye tab bhi waise hi chalta hai jab "letters" words, numbers ya ids hon.

**Python aur JavaScript.** Python ka `fwd.get(a, b) != b` 1 map ke liye dono checks ka chhota roop hai: agar `a` ka koi link nahi, `get` `b` return karta hai aur test pass hota hai. JavaScript `has` aur `get` ke saath `Map` use karta hai. Dono har jodi ke liye naye maps banate hain, to 1 jodi ke links agli me nahi rishte.

**Ek aur tareeka: first-appearance patterns milao.** Har letter ko wo number do jis order me wo pehli baar aata hai: pehle naye letter ko 0, agle naye letter ko 1, aur aise hi. Phir word ko in numbers ki tarah likho. 2 words theek tab isomorphic hain jab unki number lists barabar hon. Chalo Example 3 try karte hain:

- `ccd`: c naya hai, to 0; c phir, 0; d naya hai, 1. Pattern 0 0 1 hai.
- `eef`: e naya hai, 0; e phir, 0; f naya hai, 1. Pattern 0 0 1 hai. Barabar, to YES.
- `efe`: e naya hai, 0; f naya hai, 1; e phir, 0. Pattern 0 1 0 hai. 0 0 1 ke barabar nahi, to NO.

Isko bhi har word ke liye ek map chahiye, letter se uske number tak, to kharcha wahi O(L) hai. 1 jodi ke liye likhne me thoda lamba hai, par ye har word ko ek **key** deta hai. Wahi key chahiye jab bahut se words ko shape se group karna ho, jaisa neeche follow-ups dikhate hain.

Ab lalchane wale galat raaste.

Pehla hai sirf 1 map use karna. Ye poora dikhta hai: ye check karta hai ki har letter hamesha same letter bane, aur "rule" sunne me yahi lagta hai. Ye `nanak lilim` pass karta hai aur `aab bxx` pakadta hai. **Lekin ye galat jawab deta hai!** `abc xxy` par map `fwd` ko a → x, b → x aur c → y milte hain, aur kabhi clash nahi hota, kyunki `s` ka har letter apna target rakhta hai. To ye YES print karta hai. Par `a` aur `b` dono `x` bante hain, aur vaada 2 iski manaahi karta hai. Doosra map sajawat nahi hai. Wo vaada 2 hai.

Is galti ka ek jaldi test hai `s` aur `t` ko swap karna. Jawab nahi badalna chahiye, kyunki 1-to-1 rule ulta chalaya ja sakta hai. 1 map ke saath `abc xxy` YES kehta hai jabki `xxy abc` NO kehta hai. Wo fark ek red flag hai.

> **Note:** "Same shape" symmetric hai: agar `s` `t` me badal sakta hai, to `t` `s` me badal sakta hai. Jo check (s, t) aur (t, s) ke liye alag jawab de, usme aadhi condition missing hai.

Doosra galat raasta letter counts milata hai. `s` aur `t` me har letter gino, counts ki 2 lists sort karo, aur unhe milao. Agar rule hai, to counts sach me barabar hain, kyunki `s` ka har letter `t` ke apne letter me same count ke saath badalta hai. Par ulta galat hai. `aab` aur `bxx` me counts {2, 1} aur {1, 2} hain, jo sort hokar same list bante hain. Phir bhi repeats `aab` me positions 0 aur 1 par hain aur `bxx` me positions 1 aur 2 par. Counts bhool jaate hain ki letters **kahan** hain, aur shape poori tarah kahan ke baare me hai. Barabar counts zaroori condition hai, kaafi nahi.

Teesra, chhota jaal hai maps ko 1 jodi se agli tak bina clear kiye reuse karna. Jodi 1 ka link `a → x` jodi 2 se koi lena dena nahi rakhta. Hamare references har jodi ke liye naye maps banate hain, ya `clear()` call karte hain.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya 2 maps hain, `s` se `t` aur `t` se `s`?
- Kya har position naye links store karne se pehle dono maps check karti hai?
- Kya C++ me `find` se padhte hain, aur Java me `null` check karte hain?
- Kya har jodi ke liye maps naye hain?
- Kya pehle clash par ruk jaate hain, aur YES sirf tab print karte hain jab poora walk saaf ho?
- Kya output 1 string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code step by step milte hain: `q` padho, phir har jodi ke liye dono words par `fwd` aur `back` ke saath chalo, pehle clash par `false` return karo, aur YES ya NO print karo. Check apna alag function hai, `sameShape`, to clash seedhe `return false` karke walk khatam kar sakta hai. C++ 2 maps ko function ke bahar rakhta hai aur har jodi ki shuruaat me `clear()` call karta hai, jo unki memory rakhta hai; Java function ke andar 2 naye maps banata hai. Dono tarah, wo har jodi ke liye khaali shuru hote hain.

## Jaancho aur seekho

Chalo code ko 3 jodiyon par chalate hain: `aba cdc`, `ab cc` aur `xy yy`. Hum 2 maps badhte hue aur clash par rukte hue dekhte hain.

[[visual:two-maps-dry-run]]

`aba cdc` ke liye walk a → c aur b → d jodta hai, aur aakhri `a` phir `c` se milta hai: YES. `ab cc` ke liye walk a → c jodta hai, phir `b` `c` se milta hai, jo pehle se `a` ka hai: NO. `xy yy` ke liye walk x → y jodta hai, phir `y` `y` se milta hai, jo pehle se `x` ka hai: NO. Wo aakhri jodi dikhati hai ki khud par map hone wala letter bhi baaki sab ki tarah check hota hai.

**Time complexity:** har position 2 lookups aur 2 stores karti hai, har ek average O(1). To length L ki jodi O(L) kharcha karti hai, aur poora input O(kul length), zyada se zyada 4 · 10^5 steps.

**Space complexity:** har jodi O(26), kyunki har map zyada se zyada 26 letters rakhta hai.

Dilchasp observations:

- **2 vaade, 2 maps.** Har map theek 1 vaada check karta hai. 1 map chhodna 1 vaada chhodna hai.
- **Symmetry muft test hai.** `s` aur `t` swap karne se jawab kabhi nahi badalna chahiye.
- **Counts zaroori hain, kaafi nahi.** Jab bhi rule ho wo match karte hain, par jab koi na ho tab bhi match kar sakte hain.
- **Shape ka idea general hai.** Har letter ko uski pehli appearance ke index se badlo: `mama` → 0 1 0 1, `papa` → 0 1 0 1. 2 words theek tab isomorphic hain jab ye lists barabar hon.

Humne kaise test kiya:

- Brute force ne, har jodi positions check karke, har chhota test check kiya.
- Jodiyan jahan `s` ke 2 letters `t` ke 1 letter par jaate hain 1-map hal ko pakadti hain.
- Jodiyan jahan `t` ke sahi letter counts shuffled jagahon par hain count comparison ko pakadti hain.
- Jo jodiyan YES jodi se 1 position me alag hain wo beech me aur aakhir me clashes check karti hain.
- Length 10^5 ki 4 jodiyan aur 10^4 chhoti jodiyan speed aur har jodi ke naye maps check karti hain.

Aam galtiyan:

- Sirf `s` se `t` wala map use karna.
- Positions ki jagah letter counts milana.
- C++ me `fwd[a]` se padhna, jo 0 character insert karta hai.
- Java me `Character` ya `Integer` objects ko `==` se compare karna.
- Pichhli jodi ke maps rakhe rehna.

Is chapter ke related problems: `anagram-groups-count` (aisi key jo letters ka order bhool jaati hai, jabki ye problem order ki parwah karta hai) aur `map-api-trace` (yahan use hue map operations, unke jaalon ke saath).

Interview follow-ups:

- **Agar input 2 sentences ho aur "letters" words hon?** Wahi 2-map check `unordered_map<string, string>` ya `HashMap<String, String>` ke saath chalta hai, jahan hash maps sach me chamakte hain.
- **Agar sirf vaada 1 chahiye, to 2 letters target share kar sakte hain?** Sirf `fwd` rakho. Wo alag sawaal hai, aur 1-map code uske liye sahi hai.
- **Bahut se words ko shape se kaise group karoge?** Har word ko uske first-appearance pattern me badlo, jaise `0,1,0,1`, aur patterns ko hash map me gino, jaise anagrams ko unke sorted letters se gina tha.

**Revision card:** `s` aur `t` par saath chalo; `fwd` check karta hai ki `s` ka letter 1 target rakhe, `back` check karta hai ki `t` ke letter ka 1 source ho; kisi me bhi clash matlab NO; har jodi O(L); kabhi akele 1 map ya letter counts par bharosa mat karo.

**1-to-1 rule ke 2 vaade hain: har ek ko uske apne map se check karo, aur jawab ek hi walk me saaf milta hai.**
