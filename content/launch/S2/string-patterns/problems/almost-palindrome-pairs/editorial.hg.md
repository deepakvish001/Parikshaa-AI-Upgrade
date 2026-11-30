## Samasya

**Har word ke liye wo sabse kam ek-letter badlaav dhoondho jo use palindrome banate hain, aur dictionary order me sabse chhota palindrome jo un badlaavon se ban sakta hai. `countChanges(w)` aur `fixWord(w)` likho.**

```text
Input        Output
2            2 binib
binod        2 abba
dcba
```

`binod` me aaine wale jode hain (`b`, `d`) aur (`i`, `o`), aur beech ka `n` akela khada hai. Dono jode alag hain, to 2 badlaav. Har jode ko uske chhote letter ke barabar karne se `binib` banta hai. `dcba` me jode (`d`, `a`) aur (`c`, `b`) ban jaate hain `a a` aur `b b`: `abba`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Ise palindrome banao" ke kai matlab ho sakte hain: letters badlo, letters jodo, letters hatao, ya unhe khiskaao. Har ek alag samasya hai. Kuch aur sochne se pehle poochho ki kaunse kadam allowed hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume small letters ke `t` **words** milte hain.
- Ek **badlaav** **ek letter** ko doosre letter se badalta hai. Letters kabhi jode, hataye ya khiskaaye nahi jaate, to length wahi rehti hai.
- Hume wo **sabse kam** badlaav chahiye jo word ko **palindrome** bana dein.
- Utne sabse kam badlaavon wale kai palindromes ho sakte hain. Hum **dictionary order me sabse chhota** print karte hain.
- Output hai **number**, ek space, aur **palindrome**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countChanges(const string& w) {
    // how many changes are needed at least?
}

string fixWord(const string& w) {
    // make those changes so the result is as small as possible
}
```

Andar ka code abhi nahi pata. Par inputs pata hain (har ek ko ek word), outputs pata hain (ek number, aur same length ka ek word), aur ye ki dono functions shayad word ko ek hi tarah dekhte hain.

### Word ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Usme kam se kam 1 letter hai.
- Kya wo pehle se palindrome ho sakta hai? **Haan**. Tab jawab `0` aur wahi word hai.
- Kya uski length odd ho sakti hai? **Haan**. Tab uska ek beech ka letter hai jiska koi jodidaar nahi.
- Wo kitna lamba ho sakta hai? **5·10^5 letters tak.**

### Badlaavon ke baare me sawaal

- Kya badlaav letter ko **koi bhi** letter bana sakta hai? **Haan**, `a` se `z` me se koi bhi.
- Kya kuch letters badalne me zyada kharcha hai? **Nahi**. Har badlaav ka kharcha 1 hai.
- Kya beech ka letter badal sakte hain? **Badal sakte hain, par isse kabhi fayda nahi**: wo pehle se khud se match karta hai.

> **Note:** Doosra sawaal bekaar lagta hai, par wo batata hai ki sirf badlaavon ki **ginti** maayne rakhti hai, ye nahi ki hum kaunse letters likhte hain. Yahi aazaadi baad me hume sabse chhote letters chunne deti hai.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? **Zyada se zyada n / 2**, har jode ke liye ek.
- Kya hamesha jawab hai? **Haan**. Letters badalkar koi bhi word palindrome ban sakta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
binod   ->  2 binib
```

**Kyun ye example?** Odd length, do kharab jode, aur dono me chhota letter baayen hai. Ye dikhata hai ki beech ka letter waisa hi rehta hai.

```text
dcba    ->  2 abba
```

**Kyun ye example?** Even length, aur dono jodon me chhota letter **daayen** hai. Jo hal hamesha baayen wala letter rakhta hai wo `dccd` deta hai, palindrome hai, par sabse chhota nahi.

```text
kayak   ->  0 kayak
```

**Kyun ye example?** Pehle se palindrome. Na ginne ko kuch, na badalne ko.

```text
ab      ->  1 aa
```

**Kyun ye example?** Sabse chhota word jise badlaav chahiye, aur ek badlaav wale do jawab, `aa` aur `bb`. Ye "sabse chhota" jaanchta hai.

Haath se chalane ke liye hum `binod` aur `dcba` lenge. Dono milkar dono lengths, ek beech ka letter, aur har taraf chhota letter dikhate hain.

Kuch observations:

- Palindrome ko har `i` ke liye `w[i] == w[n − 1 − i]` chahiye. To word **aaine wale jodon** me bantta hai: (0, n − 1), (1, n − 2), aur aage, plus `n` odd ho to beech ka letter.
- Jode **alag-alag** hain: har position theek ek jode me hai. Ek jode me letter badalne se doosra joda na bigadta hai na sudharta hai.
- Jo joda pehle se match karta hai use **koi** badlaav nahi chahiye. Jo joda alag hai use **kam se kam ek** badlaav chahiye, aur **ek kaafi hai**: ek letter ko doosre me badal do.
- To sabse kam badlaav bas **alag jodon ki ginti** hai.
- Jab hum kisi jode ko ek badlaav se theek karte hain, to uske do letters me se **koi bhi** rakh sakte hain. Chhota wala word ko chhota banata hai.

### Brute force

Sabse seedha idea: same length ka har palindrome aazmao, gino ki wo word se kitni jagah alag hai, aur sabse achha rakho. Palindrome apne pehle half (aur beech) se tay hota hai, to palindromes ki list pehle halves ki list se bana sakte hain. Aur kyunki jawab hamesha word ke apne letters hi use karta hai (har joda apna ek letter rakhta hai), hum sirf wahi letters aazma sakte hain.

```python
for half in all_halves_in_order(sorted_letters_of_w):
    p = half + mirror(half)
    diff = number of places where p and w differ
    keep p if diff is smaller than the best so far
```

Halves ko dictionary order me chalana aur sirf **strictly** chhota `diff` rakhna ka matlab hai ki tie par pehla, sabse chhota palindrome rehta hai.

Chalo ise `ab` par haath se chalate hain. Iske letters `a` aur `b` hain, aur length 2 ka palindrome apne pehle letter se tay hota hai. Half `a` deta hai `aa`, jo `ab` se 1 jagah alag hai. Half `b` deta hai `bb`, jo bhi 1 jagah alag hai, kam nahi, to `aa` rehta hai. Jawab `1 aa` hai.

Ye sahi hai. Par kaam gino. `k` alag letters aur length `n` wale word ke `k^(n/2)` aise palindromes hain. 4 letters aur 40 length ke saath ye `4^20` hai, lagbhag `10^12`. Hamare words me `5·10^5` letters tak hain. Ye sirf bahut chhote words ke liye chalta hai.

Brute force kya barbaad karta hai? Ye poore palindromes aazmata hai, par hamare observations kehte hain ki jode **alag-alag** hain. Har jode ka faisla akele kar sakte hain. Chalo tez hone ke aam raaste ginte hain:

- `O(n log n)` matlab sorting. Sorting jodon ko tod degi, jo positions par tike hain. Nahi.
- `O(n)` matlab ek walk, har jode par `O(1)`. Palindrome check wale do pointers har jode par theek ek baar jaate hain.

To lakshya hai jodon par ek walk.

### Optimal

**Ginna.** `i` ko baayen end par aur `j` ko daayen end par rakho. Jab tak `i < j`, letters `w[i]` aur `w[j]` ek joda banate hain. Agar alag hain, 1 jodo. Dono ko andar le aao. Jab `i` aur `j` milein (odd length) ya ek doosre ko paar karein (even length), har joda ek baar dekha ja chuka hai.

```python
def count_changes(w):
    changes = 0
    i = 0
    j = len(w) - 1
    while i < j:
        if w[i] != w[j]:
            changes += 1
        i += 1
        j -= 1
    return changes
```

**Banana.** Wahi walk word ki ek copy `s` par. Jab `s[i]` aur `s[j]` alag hon, dono ko dono me se chhota bana do. Unme se ek pehle se wahi letter hai, to ye theek ek badlaav hai.

```python
def fix_word(w):
    s = list(w)
    i = 0
    j = len(s) - 1
    while i < j:
        if s[i] != s[j]:
            small = min(s[i], s[j])
            s[i] = small
            s[j] = small
        i += 1
        j -= 1
    return "".join(s)
```

Chalo ise `binod` par haath se chalate hain, index 0 se. Letters hain `b i n o d` 0 se 4 tak.

- `i = 0`, `j = 4`: `b` aur `d` alag. `small = b`. Dono ban jaate hain `b`: `binob`. Ek badlaav.
- `i = 1`, `j = 3`: `i` aur `o` alag. `small = i`. Dono ban jaate hain `i`: `binib`. Do badlaav.
- `i = 2`, `j = 2`: `i < j` false hai. Ruko. Beech ka `n` kabhi chhua nahi gaya.
- Jawab: `2 binib`.

Ab `dcba`, letters `d c b a` 0 se 3 tak:

- `i = 0`, `j = 3`: `d` aur `a` alag. `small = a`. Dono ban jaate hain `a`: `acba`.
- `i = 1`, `j = 2`: `c` aur `b` alag. `small = b`. Dono ban jaate hain `b`: `abba`.
- `i = 2`, `j = 1`: paar ho gaye. Ruko.
- Jawab: `2 abba`.

Aur `kayak`: `k`, `k` match; `a`, `a` match; beech ka `y` akela. Koi badlaav nahi, to `0 kayak`.

Doosre sample se do aur jaldi wale runs. `ab` par: `i = 0`, `j = 1`, `a` aur `b` alag, `small = a`, dono ban jaate hain `a`. Phir `i = 1`, `j = 0`, aur wo paar ho gaye. Jawab: `1 aa`, ek-badlaav wale do jawabon me chhota. `zzaz` par: bahar ka joda `z`, `z` match karta hai aur kuch kharcha nahi. Andar ka joda index 1 par `z` aur index 2 par `a` hai; alag hain, `small = a`, to word ban jaata hai `zaaz`. Jawab: `1 zaaz`. Dhyan do ki bahar ke `z` rehte hain, chahe `a` chhota ho: pehle se match karne wala joda kabhi chhua nahi jaata, kyunki use badalna bina wajah do badlaav ka kharcha hai.

Kisi bhi jawab ko haath se jaanchne ka jaldi tareeka: nateeja ulta padho (wahi hona chahiye), gino ki wo word se kitni jagah alag hai (wo print kiya number hona chahiye), aur har theek kiya joda dekho (usme uske do purane letters me se chhota hona chahiye).

> **Note:** Ye sabse chhota palindrome kyun hai? Nateeje ko baayen se daayen dekho. Left half ki position `i` par joda (`i`, `n − 1 − i`) apne do letters me se ek rakhega (koi aur letter do badlaav lega), aur humne chhota chuna. Har pehle wali position pehle se jitni chhoti ho sakti thi utni thi. To sabse kam badlaavon wala koi palindrome apne pehle farak par isse chhota nahi ho sakta.

#### Har kharab jode ke liye ek badlaav sabse kam kyun hai

Alag joda tab tak toota hai jab tak uske do letters me se kam se kam ek na badle, aur kahin aur ka badlaav use nahi chhoota. To har kharab jode ko apna badlaav chahiye: kam se kam utne badlaav jitne kharab jode. Har kharab jode ke liye ek badlaav kaafi hai, to sabse kam theek kharab jodon ki ginti hai. Ye tark, "ek neeche ki seema aur usse milta ek tareeka", hi batata hai ki greedy jawab sahi hai.

#### Teen galat raaste

Chalo chookon ko ikattha karte hain, kyunki har ek asli aadat hai.

- **Har joda do baar ginna.** `for i in 0..n-1: if w[i] != w[n-1-i]: count++` likhne ka mann karta hai. Par joda (0, 4) `i = 0` par milta hai aur phir `i = 4` par. `binod` par ye `4` print karta hai. **Seekh: jab do pointers beech me milte hain, to sirf `i < j` tak chalo, taaki har joda ek baar dikhe.**
- **Hamesha ek side copy karna.** Code har kharab jode ke liye `s[i] = s[j]` karta hai. Ginti sahi hai aur nateeja palindrome hai, to sahi lagta hai. Par `binod` par ye `donod` deta hai, aur `ab` par `bb`. **Seekh: jab aazaad choice ho aur samasya sabse chhota maange, to wo choice karo jo us jagah sabse chhoti ho.**
- **Ek joda theek karo, phir shuru se.** Ek aur natural plan: jab tak word apne ulte ke barabar nahi, ulta banao, pehli jagah dhoondho jahan wo alag hain, wo joda theek karo, aur dohraao. Ye sahi jawab deta hai, par har round ulta word banata hai, jo `O(n)` hai, aur `n / 2` rounds ho sakte hain. `4·10^5` letters ke word par jahan har joda kharab hai, ye lagbhag `8·10^10` kadam hain. **Seekh: jab har joda akele tay ho sakta hai, to use ek baar tay karo aur aage badho; jo theek kar chuke use dobara mat jaancho.**

#### Recap

1. Word alag-alag aaine wale jodon ka set hai, plus odd length par ek beech ka letter.
2. Sabse kam badlaav alag jodon ki ginti hai.
3. Har aise jode ko uske chhote letter se theek karo taaki sabse chhota palindrome mile.
4. Do pointers, `i < j`, har jode par ek baar jaate hain.

Pseudocode me:

```text
i = 0, j = n - 1, changes = 0
while i < j:
    if s[i] != s[j]:
        changes = changes + 1
        s[i] = s[j] = min(s[i], s[j])
    i = i + 1, j = j - 1
return changes, s
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop sirf `i < j` tak chalta hai, taaki har joda ek baar dikhe aur beech ka letter chhoot jaaye?
- Kya match karne wala joda kuch kharcha nahi karta?
- Kya theek karne wala `min(s[i], s[j])` **dono** jagah likha jaata hai?
- Kya C++ aur Java me hum word ki **copy** par kaam karte hain (`string s = w;`, `char[] s = w.toCharArray();`), taaki `countChanges` aur `fixWord` dono asli word dekhein?
- Kya ginti `int` hai? Wo zyada se zyada `n / 2` hai, to haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har alag joda, wo letter jo wo banta hai, aur har word ka jawab.

[[visual:fix-pairs-dry-run]]

### Time complexity kya hai?

Har function `i` aur `j` ko ek doosre ki taraf chalata hai, lagbhag `n / 2` kadam, har kadam par `O(1)` kaam. To Time complexity har word ke liye `O(n)` aur saare words ke liye `O(total letters)` hai. Brute force exponential tha, aur "theek karo, ulta karo, dohraao" wala plan `O(n^2)` tha.

### Space complexity kya hai?

Us copy ke liye `O(n)` jo jawab banti hai. Sirf ginne ke liye bas `O(1)` chahiye.

### Dilchasp observations

- Palindrome check wale do pointers ne saara kaam kiya. Yahan wo pehle mismatch par rukte nahi; use theek karte hain aur aage badhte hain.
- Jode ek doosre par asar nahi daalte. Jab samasya aazaad hisson me bant jaaye, to sabse achha jawab bas har hisse ka sabse achha jawab, jodkar, hai.
- "Kitne" aur "kaunsa" dono ka jawab ek hi walk se aaya. Ginti ne bataya kitni choices karte hain, `min` ne bataya kaunsi.
- Greedy jawab ko saabit karne ke do hisse hain: neeche ki seema (har kharab jode ko badlaav chahiye) aur usse milta tareeka (har kharab jode par ek badlaav).

### Aam galtiyan

- `i` ko poore word par chalana aur har joda do baar ginna.
- Hamesha baayen wala letter rakhna, ya hamesha daayen wala.
- Odd word ka beech wala letter badalna.
- `countChanges` ke andar asli word badal dena aur phir badle hue word par `fixWord` chalana (ya ulta).
- Har fix ke baad ulta dobara banana, jo `O(n^2)` hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter, do letters jo match karte hain aur jo alag hain, odd aur even length ke pehle se palindrome words, sirf ends par kharab joda, kuch jodon me chhota letter baayen aur kuch me daayen, har joda kharab, ulta alphabet, `5·10^5` letters ka word jisme har joda kharab hai, aur ek test me `10^4` chhote words.

### Interview follow-ups

- "Har badlaav ka kharcha hai: `x` ko `y` banane ka kharcha `|x − y|`." Ab kharab joda `|s[i] − s[j]|` ka hai: kisi bhi letter ko doosre tak le jao.
- "Tum zyada se zyada `k` letters badal sakte ho. Kya palindrome bana sakte ho?" Kharab jode gino aur `k` se compare karo.
- "Iski jagah sabse bada palindrome banao." `min` ki jagah `max` lo.
- "Tum letters hata bhi sakte ho." Ye longest palindromic subsequence wali bahut mushkil samasya hai, baad ke stage ke liye.

### Judi samasyaen

`palindrome-word` wahi walk hai jo pehle kharab jode par ruk jaati hai. `palindrome-after-cleaning` unhi do pointers me skipping jodta hai. `can-form-palindrome` letters badalne ki jagah khiskaane deta hai, aur isliye jodon ki jagah ginti use karta hai.

**Seekh nayi baat ko purani se jodti hai: jo do pointers palindrome jaanchte hain wahi use theek bhi karte hain, ek-ek aazaad aaina joda, har ek ka chhota letter rakhte hue.**
