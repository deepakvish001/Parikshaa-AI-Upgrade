## Samasya

**`n` letters ka ek board `s` diya hai, small aur capital. Sirf uske vowels (`a e i o u` aur `A E I O U`) ka order ulto. Baaki har letter apni jagah rehta hai. Naya board print karo.**

```
Input:
10
IndoreChai

Output:
indareChoI
```

`IndoreChai` ke vowels, left se right, `I o e a i` hain. Wo jagah 0, 3, 5, 8 aur 9 par baithe hain. Ulte order me vowels `i a e o I` hain, aur wo unhi 5 jagahon me wapas jaate hain. Consonants `n d r C h` kabhi nahi hilte. To board `indareChoI` padhta hai.

## Samasya samjho

Turant code par mat koodo. Pehle bilkul saaf karte hain ki kya hilta hai aur kya rukta hai.

Board letters ki ek row hai. Kuch jagahon par vowel hai, baaki par consonant. **Vowel wali jagahon ka set nahi badalta.** Agar jagah 3 par pehle vowel tha, to baad me bhi vowel hai, shayad koi doosra. Agar jagah 1 par `n` tha, to ab bhi `n` hai. Sirf vowel wali jagahon ka **saamaan** badalta hai, aur ye badlaav ek ulat-pher hai: pehli vowel jagah ko aakhri vowel milta hai, doosri vowel jagah ko doosra aakhri vowel, aur aise hi aage.

Wo details jo output tay karti hain:

- **Dono case vowels hain.** `A` bhi utna hi vowel hai jitna `a`. `IndoreChai` jaisa board capital vowel se shuru hota hai, aur use hilna hi chahiye.
- **Vowel apna case rakhta hai.** Letter jaisa hai waisa hi chalta hai. Jagah 0 ka capital `I` jagah 9 par capital `I` hi pahunchta hai. Hum koi letter badalte nahi, sirf hilaate hain.
- **`y` vowel nahi hai.** `TrySkyGym` me koi vowel nahi.
- **Board me sirf letters hain.** Na spaces, na digits, na punctuation. `n` kam se kam 1 hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and s -> swap the vowels so their order is reversed -> print s
```

> **Note:** Jab problem kahe "sirf kuch items ulto", to likh lo ki kaunsi positions fixed hain aur kaunsa saamaan hilta hai. Yahan vowels ki positions fixed hain aur vowels khud hilte hain. In 2 ko mila dena hi wo galti hai jisse log poori string ulat dete hain.

### Input ke baare me sawaal

- Board kitna lamba ho sakta hai? **1 se 2 · 10^5 letters tak.**
- Kya board me koi vowel na ho, ye ho sakta hai? **Haan.** Tab kuch nahi hilta.
- Kya board sirf vowels ka ho sakta hai? **Haan.** Tab poora board ulat jaata hai.
- Kya same vowel do baar aa sakta hai? **Haan.** 2 barabar letters ko swap karne se kuch nahi badalta, aur wo theek hai.
- Kya spaces ho sakte hain? **Nahi.** Board ko ek word ki tarah padh sakte hain.

### Output ke baare me sawaal

- Output kitna lamba hai? **Theek `n` letters**, input jitna hi.
- Kya hamesha jawab hai? **Haan.** Bina vowel wale board ka bhi jawab hai: wo khud.
- Kya 2 alag output dono sahi ho sakte hain? **Nahi.** Ulat-pher har jagah tay kar deta hai.

Chhote sawaal, par ye code tay karte hain: vowel test ko 10 letters chahiye, 5 nahi, aur loop ko 0 ya 1 vowel wala board bina toote sambhalna hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch boards haath se nikaalte hain.

**Example 1:** `IndoreChai` → `indareChoI`.

**Kyun ye example?** Isme 5 vowels hain, odd ginti, to beech wala vowel `e` apni jagah rehta hai. Ye capital vowel se shuru hota hai, jo sirf small vowels wala check chhod dega. Aur iske consonants vowels ke beech asmaan gaps me baithe hain, to ek side ko doosri se zyada chalna padta hai.

**Example 2:** `TrySkyGym` → `TrySkyGym`.

**Kyun ye example?** Bilkul koi vowel nahi, aur 3 `y` letters jo vowel jaise lagte hain. Jawab board khud hai. Jo code maan leta hai ki "kam se kam 1 vowel hai", wo yahan tootta hai.

**Example 3:** `AmritsarDhaba` → `amratsarDhibA`.

**Kyun ye example?** Aage ka capital `A` aur peeche ka small `a` jagah badalte hain. Ye dikhata hai ki case letter ke saath safar karta hai. Isme 3 barabar `a` vowels bhi hain, to kuch swaps kuch nahi badalte.

Chalo Example 1 par index 0 se shuru karte hain aur dheere, pakke tareeke se karte hain:

- Board par chalo aur vowels unki jagah ke saath likho: `I` 0 par, `o` 3 par, `e` 5 par, `a` 8 par, `i` 9 par.
- Vowels ki list ulto: `i a e o I`.
- Unhe is naye order me jagah 0, 3, 5, 8, 9 me wapas rakho: jagah 0 ko `i`, jagah 3 ko `a`, jagah 5 ko `e`, jagah 8 ko `o`, jagah 9 ko `I`.
- Board ab `i n d a r e C h o I` hai, yaani `indareChoI`.

Observations:

- **Jagah 0 aur jagah 9 ne apne vowels badle.** Jagah 3 aur jagah 8 ne bhi. Jagah 5, beech me, ne apna hi rakha.
- **Ulat-pher left se k-th vowel ko right se k-th vowel ke saath jodta hai.** Ye wahi jodi hai jo array ulatne me banti hai, bas sirf vowels par gini hui.
- **Consonants bas rukaavat hain.** Wo kabhi jawab me nahi padhe jaate, sirf unke upar se kadam rakha jaata hai.
- **Har letter ko kam se kam ek baar dekhna padega.** Vowel kahin bhi chhupa ho sakta hai, to koi hal O(n) se tez nahi.

### Brute force

Jo kadam humne haath se kiye, wo pehle se ek sahi program hain.

```
spots = []          // places of the vowels, left to right
for i = 0 to n - 1:
    if s[i] is a vowel: spots.append(i)
picked = the letters s[spots[0]], s[spots[1]], ...
reverse(picked)
for k = 0 to len(spots) - 1:
    s[spots[k]] = picked[k]
print s
```

Ye saaf taur par sahi hai: jagahen wahi rehti hain, aur unme rakhe letters ulte order wale vowels hain.

Ye kitna slow hai? Bilkul slow nahi: ikattha karne ka 1 pass, 1 ulat-pher, wapas likhne ka 1 pass. Ye O(n) time hai. Ye `n` tak items ki 2 extra lists use karta hai, to O(n) extra memory. `n = 2 · 10^5` par ye turant khatam hota hai. Ye hamara `brute.py` hai, aur chhote tests ke liye accha checker hai.

To aage kyun dekhein? Kyunki ye chapter ek aadat ke baare me hai: **jab jawab sabse left ko sabse right ke saath jodna ho, to two pointers ye kaam usi jagah karte hain, bina extra list ke.** Interview me list wale version ka agla sawaal lagbhag hamesha hota hai "kya bina extra memory ke kar sakte ho?". Aur is chapter ke bade problems me extra list ka option nahi hota. Chalo pattern ek aise problem par seekhte hain jahan use aasani se check kar sakein.

> **Note:** Brute force ka slow hona zaroori nahi. Yahan wo extra memory ke saath O(n) hai. Behtar hal memory sudhaarta hai, time nahi. Hamesha batao ki kaunsa resource bacha rahe ho.

### Optimal

"Pehla vowel aakhri ke saath, doosra doosre aakhri ke saath" wali jodi theek wahi hai jo **ulte siron se two pointers** banaate hain. `l` ko shuru me aur `r` ko aakhir me rakho:

- Agar `s[l]` vowel nahi hai, to wo kisi jodi ka hissa nahi. `l` ko ek kadam right le jao.
- Warna, agar `s[r]` vowel nahi hai, to `r` ko ek kadam left le jao.
- Warna dono vowels par hain. Wo bahar se andar ki agli jodi hain. Unhe swap karo, phir dono ko andar le aao.
- Jab `l` aur `r` milen ya ek doosre ko paar karen, ruk jao.

```
l = 0, r = n - 1
while l < r:
    if s[l] is not a vowel: l = l + 1
    else if s[r] is not a vowel: r = r - 1
    else:
        swap(s[l], s[r])
        l = l + 1
        r = r - 1
print s
```

Chalo Example 1, `I n d o r e C h a i`, jagah 0 se 9, par chalte hain.

- `l = 0, r = 9`: `I` aur `i` dono vowels hain. Swap. Board `i n d o r e C h a I` hai. Ab `l = 1, r = 8`.
- `l = 1`: `n` vowel nahi. `l = 2`.
- `l = 2`: `d` vowel nahi. `l = 3`.
- `l = 3, r = 8`: `o` aur `a` dono vowels hain. Swap. Board `i n d a r e C h o I` hai. Ab `l = 4, r = 7`.
- `l = 4`: `r` (letter) vowel nahi. `l = 5`.
- `l = 5, r = 7`: `e` vowel hai, `h` nahi. `r = 6`.
- `l = 5, r = 6`: `C` vowel nahi. `r = 5`.
- `l = 5, r = 5`: `l < r` false hai. Ruko.

Board `indareChoI` hai, brute force jaisa hi. Beech wala vowel `e` kabhi swap nahi hua, kyunki dono pointers usi waqt us tak pahunche.

**Ye sahi kyun hai?** Sirf vowels dekho, left se 1 se `m` tak numbered. Daava: jab `l` aur `r` k-th baar dono vowels par rukte hain, to `l` vowel number `k` par hai aur `r` vowel number `m - k + 1` par. Shuru me `l` har vowel ke left me hai aur `r` har vowel ke right me. `l` sirf consonants chhodta hai, to pehla vowel jis par wo rukta hai wo vowel 1 hai; `r` sirf consonants chhodta hai, to pehla vowel jis par wo rukta hai wo vowel `m` hai. Swap ke baad dono apne vowel se aage badhte hain, aur yahi tark vowels 2 aur `m - 1` deta hai, aur aage. Koi pointer kabhi vowel nahi chhodta, kyunki wo sirf consonant letter ke paar jaata hai, ya us vowel ke paar jo usne abhi swap kiya. Loop `l ≥ r` par rukta hai: tab har jodi `(k, m - k + 1)` jisme `k < m - k + 1` swap ho chuki hai, aur beech wala vowel, agar `m` odd hai, rukta hai. Theek yahi ulat-pher hai.

Har kadam kam se kam 1 pointer ko 1 se hilata hai, aur gap `r - l` `n - 1` se shuru hota hai, to loop zyada se zyada `n - 1` baar chalta hai.

Ab lalchaane wale galat raaste.

Pehla hai sirf `aeiou` check karna. Ye `TrySkyGym` par aur kai lowercase boards par chalta hai. **Lekin ye galat jawab deta hai!** `IndoreChai` par capital `I` ko consonant maana jaata hai, to `l` uske paar chala jaata hai. Jodiyan khisak jaati hain: `o` ki jodi `i` se banti hai, aur `e` ki `a` se. Chalo theek galat output likhte hain, kyunki wo acchi seekh hai. Small vowels `o e a i` jagah 3, 5, 8, 9 par hain. Ulte: `i a e o`. Board `I n d i r a C h e o` ban jaata hai, yaani `IndiraCheo`. Capital `I` aage atka rehta hai. Seekh: **jab problem kahe "dono case", to sabse pehle sample me ek capital vowel test karo.**

Doosra hai poora board ulat dena. Ulatna two pointers ka sabse mashhoor kaam hai, to haath pehle wahi likhta hai. `IndoreChai` par ye `iahCerodnI` deta hai. Har consonant hil gaya. Seekh: siron se two pointers ek auzaar hai, aur yahan use sirf vowels khilaane hain. Chhodna hi poora problem hai.

Teesra baareek hai. Loop har kadam par dono pointers hilata hai, aur sirf tab swap karta hai jab dono vowels par hon:

```
while l < r:
    if s[l] is a vowel and s[r] is a vowel: swap
    l = l + 1
    r = r - 1
```

Ye saaf dikhta hai. `IndoreChai` par ye siron par `I` aur `i` swap karta hai, phir kabhi 2 vowels aamne-saamne nahi laata, aur `indoreChaI` print karta hai: `o` aur `a` ko jagah badalni thi par nahi badli. Ek chhota board wajah aur saaf dikhata hai: `aebc`. `l = 0` `a` par hai, `r = 3` `c` par. Dono vowels nahi, to swap nahi, aur dono hilte hain. `l = 1` `e` par hai, `r = 2` `b` par. Swap nahi, dono hilte hain. Ruko. Output `aebc` hai, par sahi jawab `eabc` hai: 2 vowels ko jagah badalni chahiye. `l` wala vowel `a` jodi ka intezaar kar raha tha, aur program use paar le gaya. **Jo pointer vowel par khada hai, use tab tak rukna hai jab tak doosra pointer bhi ek na dhoondh le.** Isi liye optimal loop chhodne wali branches me sirf ek pointer hilata hai.

> **Note:** "Chhodo aur swap karo" wale two-pointer loops me teen branches is order me likho: left par chhodo, right par chhodo, dono par kaam karo. Har branch sirf wahi pointers hilati hai jinka kaam ho chuka.

**C++: vowel test ek `switch` ki tarah, board ek `string`.**

```cpp
bool isVowel(char c) {
    switch (c) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            return true;
        default:
            return false;
    }
}

int l = 0, r = n - 1;
while (l < r) {
    if (!isVowel(s[l])) l++;
    else if (!isVowel(s[r])) r--;
    else { swap(s[l], s[r]); l++; r--; }
}
cout << s << "\n";
```

`l` aur `r` `int` hain, `size_t` nahi. `n = 1` par `r` 0 se shuru hota hai, aur yahan kuch 0 se neeche nahi jaata, par jin loops me `r` 0 ke paar ja sakta hai, wahan unsigned `r` ek bahut bade number par ghoom jaata hai. Dono ko signed rakhna surakshit aadat hai.

**Java: ek `char[]`, kyunki `String` badla nahi ja sakta.**

```java
static boolean isVowel(char c) {
    return "aeiouAEIOU".indexOf(c) >= 0;
}

char[] s = in.next().toCharArray();
int l = 0, r = n - 1;
while (l < r) {
    if (!isVowel(s[l])) l++;
    else if (!isVowel(s[r])) r--;
    else { char t = s[l]; s[l] = s[r]; s[r] = t; l++; r--; }
}
System.out.println(new String(s));
```

Loop ke andar `String` par `+=` se jawab banana har baar string copy karega, kul O(n^2). `char[]` usi jagah badalta hai aur aakhir me ek baar `String` banta hai.

## Code likho

Agar walk-through saaf hai, to code chhota hai. Pehle sanity checks:

- Kya vowel test saare 10 letters, `aeiou` aur `AEIOU`, maanta hai aur `y` ko mana karta hai?
- Kya har chhodne wali branch sirf 1 pointer hilati hai?
- Kya swap branch swap ke baad dono pointers hilati hai?
- Kya loop ki shart `l < r` hai, taaki pointer kabhi khud se swap na kare ya doosre ko paar na kare?
- Kya 0 ya 1 vowel wala board bina badle nikalta hai?
- Kya output poora board hai, saare `n` letters, 1 line par?

[[code-tabs]]

Saare 5 programs ek hi loop use karte hain. Python board ko list me badalta hai, kyunki Python strings badli nahi ja saktin, aur aakhir me join karta hai. C board ko `2 · 10^5 + 5` size ke `char` array me rakhta hai, taaki end marker fit ho. JavaScript board ko letters ke array me todta hai aur wapas jodta hai. Java word ko `In` reader se padhta hai aur `char[]` par kaam karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur pointers ko chhodte aur swap karte dekhte hain.

[[visual:vowel-swap-dry-run]]

Pehla kadam 2 siron par `I` aur `i` swap karta hai. Phir `l` 2 consonants chhodta hai jabki `r` pehle se `a` par intezaar karta hai. Doosre swap ke baad `r` 2 consonants chhodta hai aur `e` par, beech wale vowel par, `l` se milta hai, aur loop ruk jaata hai.

**Time complexity:** O(n). Har loop kadam `l` ko right ya `r` ko left (ya dono) hilata hai, aur wo `n - 1` door shuru hote hain, to zyada se zyada `n - 1` kadam hain. Har kadam 1 vowel test aur shayad 1 swap hai. `n = 2 · 10^5` par ye 2 · 10^5 kadmon se kam hai.

**Space complexity:** board ke alawa O(1) extra. Brute force ko apni 2 lists ke liye O(n) chahiye.

Dilchasp observations:

- **Ulat-pher ulte siron ki jodi hai.** Jab bhi left se k-th item right se k-th ke saath jode, `l` aur `r` ko ek doosre ki taraf chalte socho.
- **Chhodna "subset ulto" ko "array ulto" bana deta hai.** Consonants jodi ke liye adrishya hain, to pointers bas unke upar se kadam rakhte hain.
- **Sirf wo pointer hilta hai jo taiyaar nahi.** Vowel par khada pointer jodi me jagah pakde hai; use hilana jodi kho dena hai.
- **Beech wala vowel rukta hai.** Odd ginti ke vowels me pointers usi par milte hain.
- **Case data hai, niyam nahi.** Hum kabhi letter ka case nahi badalte; sirf letters hilaate hain.

Humne kaise test kiya:

- Brute force, ikattha karo, ulto aur wapas likho, ne har chhota test check kiya.
- Jin boards me har vowel capital hai wo sirf small vowels wala test pakadte hain.
- Jin boards me saare vowels aage thunse hain aur kuch bilkul aakhir me, wo pointers ko bahut alag raftaar se chalaate hain, aur har baar dono pointers hilane wala loop pakadte hain.
- Consonants wale random boards poora board ulatna pakadte hain.
- Sirf consonants, sirf `y`, sirf 1 vowel, aur sirf vowels wale boards 4 chhor wali shakalein check karte hain.
- `2 · 10^5` letters ke boards speed check karte hain, aur ye ki kuch bhi slow string copies se nahi banta.

Aam galtiyan:

- Vowels me sirf `aeiou` likhna.
- `y` ko vowel ginna.
- Poora board ulat dena.
- Har kadam me dono pointers hilana.
- `l <= r` likhna aur phir letter ko khud se swap karna, yahan nuksaan nahi par jodiyan ginne wale loops me buri aadat.
- Java me loop me `String +=` se board banana.

Is chapter ke jude problems: `clean-palindrome-first-mismatch` (dono siron se wahi chhodne wala loop, par swap ki jagah compare), `is-subsequence-word` (2 strings par ek hi disha me chalne wale two pointers), aur `squares-of-sorted-signed` (siron se two pointers jo har baar badi side chunte hain).

Interview ke agle sawaal:

- **Agar board me spaces aur punctuation hote?** Kuch nahi badalta: wo vowels nahi, to pointers unhe consonants ki tarah chhodte hain.
- **Agar vowels ki jagah consonants ulatne hon?** Test palto: vowels chhodo, consonants swap karo. Loop wahi hai.
- **Agar har vowel ko ulatne ki jagah, gol ghoomte hue agle vowel ki jagah jaana ho?** Ye rotation hai, jodi nahi. Vowel jagahen ikatthi karo aur khiskaao; siron se two pointers ab pattern se mel nahi khaate.
- **Agar string ek stream ho aur tum aakhir na dekh sako?** Tab `r` ko aakhir se shuru nahi kar sakte. Dekhe hue vowels store karne padenge, jo list wala tareeka hai.
- **Agar bahut saare boards milen aur jaldi jawab dena ho?** Har board O(uski length) hai, to kul O(kul length). Koi preprocessing nahi chahiye.

**Revision card:** `l = 0`, `r = n - 1`; jab tak `l < r`: agar `s[l]` vowel nahi, `l++`; warna agar `s[r]` vowel nahi, `r--`; warna swap, `l++`, `r--`. Vowels `aeiouAEIOU` hain. O(n) time, O(1) extra.

**Jab left se k-th right se k-th ke saath jode, to two pointers siron par shuru karo, har ek ko jo nahi chahiye use chhodne do, aur pointer tabhi hilao jab uske paas intezaar karne ko kuch na bacha ho.**
