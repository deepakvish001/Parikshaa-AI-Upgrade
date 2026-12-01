## Samasya

**Text ki `t` lines di hain, har ek check karo: sirf letters aur digits rakho, case ignore karo, aur dekho ki jo bacha wo dono taraf same padhta hai ya nahi. `YES` print karo, ya `NO i j` jisme bahar se andar pehli na-milne wali jodi ki 1-based jagahen hon.**

```
Input:
2
Dad, 1 dad!
Raja, jam!

Output:
YES
NO 1 9
```

`Dad, 1 dad!` `dad1dad` rakhta hai, ek palindrome. `Raja, jam!` `rajajam` rakhta hai. Uski sabse bahar wali rakhi jodi jagah 1 par `R` aur jagah 9 par `m` hai; jagah 10 ka `!` rakha nahi jaata. `r` aur `m` alag hain, to hum `NO 1 9` print karte hain.

## Samasya samjho

Turant code par mat koodo. Palindrome check aasan lagta hai, isliye saare jaal details me hain. Chalo unki list banaate hain.

Line me 4 tarah ke characters hain: small letters, capital letters, digits, aur baaki (spaces aur punctuation). Niyam kehta hai:

- **Letters rakhe jaate hain, aur unka case ignore hota hai.** `T` aur `t` same hain.
- **Digits rakhe jaate hain.** `1` ko `1` se milna hai. Digit kabhi letter ke barabar nahi.
- **Spaces aur punctuation phenk diye jaate hain.** Wo kisi jodi me hissa nahi lete.

Phir rakhe characters bahar se andar jode jaate hain, aur **pehli jodi jo alag hai wahi output tay karti hai**. Jo 2 numbers hum print karte hain wo **original** line me jagahen hain, 1 se gini hui, jahan spaces aur punctuation ab bhi ginte hain. Saade palindrome check se yahi farak hai: hume har rakhe character ka pata nahi khona chahiye ki wo kahan rehta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read t -> for each line: find the first bad pair of kept characters -> print YES or NO i j
```

> **Note:** Jab output ek position ho, to coding se pehle 3 baatein tay karo: 0 se gini ya 1 se, original data me gini ya saaf copy me, aur kai mumkin hon to kaunsi. Yahan: 1 se, original line me, bahar se pehli jodi.

### Input ke baare me sawaal

- Kitni lines? **1 se 10^4 tak.**
- Ek line kitni lambi? **1 se 10^5 characters, kul milakar zyada se zyada 5 · 10^5.**
- Kaunse characters? **Codes 32 se 126:** letters, digits, space aur punctuation.
- Kya line me rakhne ko kuch na ho, ye ho sakta hai? **Haan,** jaise `.,!?`. Tab jawab `YES` hai.
- Kya line space se shuru ya khatam ho sakti hai? **Nahi.** Isse har language me lines padhna surakshit hai.

### Output ke baare me sawaal

- Kitni lines? **Theek `t`,** har slogan ke liye 1, order me.
- Kya hamesha `i < j`? **Haan.** `i` jodi ka left wala hai, `j` right wala.
- Kya 1 se zyada sahi jawab ho sakte hain? **Nahi.** Sirf pehli kharab jodi print hoti hai.

Chhote sawaal, par har ek kahin na kahin ek bug hai: digits bhool jaana, case ke saath compare karna, sirf spaces chhodna, saaf copy ki jagahen print karna.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch lines haath se nikaalte hain.

**Example 1:** `Dad, 1 dad!` → `YES`, aur `Raja, jam!` → `NO 1 9`.

**Kyun ye example?** Pehli line me aage capital hai, beech me digit, aur digit ke dono taraf kachra. Doosri line apni sabse pehli jodi par fail hoti hai, par tab jab right wala pointer `!` chhod chuka ho. Ye dikhata hai ki jagahen original line me gini jaati hain.

**Example 2:** `.,!?` → `YES`, `Car 12 31 rac` → `NO 6 8`, `Bus 12 21 sub` → `YES`.

**Kyun ye example?** Ek line jisme rakhne ko kuch nahi; ek line jisme har letter jodi banata hai aur sirf 2 digits fail hote hain; aur ek line jisme digits sahi jodi banate hain. Jo program digits phenk deta hai wo beech wali line par `YES` bolta hai.

**Example 3:** `TaT-tat` → `YES`, `Raja, jar!` → `YES`, `Rotor? Motor.` → `NO 5 8`.

**Kyun ye example?** Pehli line tabhi chalti hai jab case ignore ho. Doosri tabhi jab punctuation chhoda jaaye. Teesri andar gehre me fail hoti hai, 4 acchi jodiyon ke baad, right par capital `M` ke saath.

Chalo `Car 12 31 rac` par index 0 se shuru karte hain aur dheere tareeke se karte hain. Line ko uski jagahon ke saath likho:

```
place: 1 2 3 4 5 6 7 8 9 10 11 12 13
char:  C a r _ 1 2 _ 3 1 _  r  a  c
```

(`_` ek space hai.) Rakhe characters, unki jagahon ke saath, `c@1 a@2 r@3 1@5 2@6 3@8 1@9 r@11 a@12 c@13` hain. Ye 10 hain. Unhe bahar se jodo: `c@1` aur `c@13`, same; `a@2` aur `a@12`, same; `r@3` aur `r@11`, same; `1@5` aur `1@9`, same; `2@6` aur `3@8`, alag. To jawab `NO 6 8` hai.

Observations:

- **Sirf rakhe characters jodiyan banaate hain.** Kachra jodi ke liye adrishya hai.
- **Left se k-th rakha character right se k-th rakhe character ke saath jodta hai.** Bilkul ulatne jaisa, par sirf rakhe characters par.
- **Jawab ko har rakhe character ki original jagah chahiye.** Akeli saaf copy use bhool jaati hai.
- **Pehli kharab jodi par ruk sakte hain.** Uske baad kuch bhi jawab nahi badalta.
- **Har character ko dekhna pad sakta hai,** to koi tareeka har line par O(length) se behtar nahi.

### Brute force

Haath wala tareeka ek program hai: jagahon ke saath rakhi list banao, phir list ke dono siron se compare karo.

```
kept = []                      // pairs (character in small case, place)
for p = 0 to len(s) - 1:
    if s[p] is a letter or digit: kept.append((lower(s[p]), p))
m = len(kept)
for k = 0 to m / 2 - 1:
    if kept[k].char != kept[m - 1 - k].char:
        print NO kept[k].place + 1, kept[m - 1 - k].place + 1
        stop
print YES (if no pair failed)
```

Ye banawat se hi sahi hai. Kya ye slow hai? Nahi: banane ka 1 pass, compare ka zyada se zyada aadha pass, to har line O(length) aur kul O(5 · 10^5). Isko line jitni lambi ek extra list chahiye, O(length) memory. Ye `brute.py` hai.

Pichhle problem ki tarah, brute force time par theek hai. Two pointers hume **memory** dilaate hain: koi copy nahi. Aur kuch aur bhi: original jagahen muft milti hain, kyunki pointers original line par chalte hain. `(char, place)` jodiyon ki koi list nahi chahiye.

> **Note:** Agar saaf copy ke saath tumhe ye bhi store karna pade ki "ye character kahan se aaya", to ye ishaara hai ki original data par two pointers zyada saral honge.

### Optimal

`l` ko jagah 0 par aur `r` ko aakhri jagah par rakho. Har kadam 3 me se theek 1 kaam karta hai:

- `s[l]` letter ya digit nahi: wo kisi jodi me nahi ho sakta. `l` ko right le jao.
- Warna, `s[r]` letter ya digit nahi: `r` ko left le jao.
- Warna dono rakhe hue hain. Unhe small case me compare karo. Agar alag hain, to ye pehli kharab jodi hai: jawab `NO l+1 r+1`. Agar milte hain, dono ko andar le aao.

Jab `l < r` sach nahi rehta, har jodi mil chuki: jawab `YES`.

```
l = 0, r = len(s) - 1
while l < r:
    if s[l] is not a letter or digit: l = l + 1
    else if s[r] is not a letter or digit: r = r - 1
    else if lower(s[l]) != lower(s[r]): return NO l + 1, r + 1
    else: l = l + 1, r = r - 1
return YES
```

Chalo `Dad, 1 dad!`, index 0 se 10, par chalte hain:

```
index: 0 1 2 3 4 5 6 7 8 9 10
char:  D a d , _ 1 _ d a d !
```

- `l = 0, r = 10`: `r` par `!` rakha nahi jaata. `r = 9`.
- `l = 0, r = 9`: `D` aur `d`, small case me dono `d`. Match. `l = 1, r = 8`.
- `l = 1, r = 8`: `a` aur `a`. Match. `l = 2, r = 7`.
- `l = 2, r = 7`: `d` aur `d`. Match. `l = 3, r = 6`.
- `l = 3`: `,` rakha nahi jaata. `l = 4`.
- `l = 4`: ek space. `l = 5`.
- `l = 5, r = 6`: `s[l]` `1` hai, rakha jaata hai; `s[r]` space hai. `r = 5`.
- `l = 5, r = 5`: `l < r` false hai. Ruko. `YES`.

Beech wale digit `1` ko kabhi partner ki zaroorat nahi padi: odd ginti ke rakhe characters me beech wala khud se jodi banata hai.

Ab `Raja, jam!`, index 0 se 9: `R a j a , _ j a m !`.

- `l = 0, r = 9`: `!` rakha nahi jaata. `r = 8`.
- `l = 0, r = 8`: `R` aur `m`, yaani `r` aur `m`. Alag. Jawab `NO 1 9`.

Jagahen `l + 1` aur `r + 1` hain, to 1 aur 9. Ye original line ki jagahen hain, kyunki `l` aur `r` original line ke indexes hain. Kuch extra store nahi hua.

**Ye sahi kyun hai?** Wahi tark jo kuch letters ulatne me tha. `l` right me sirf us character ke paar jaata hai jo rakha nahi jaata, ya us rakhe character ke paar jo abhi match hua. To pehla rakha character jis par `l` rukta hai wo rakha character 1 hai, match ke baad agla rakha character 2, aur aage. Right se `r` ke liye bhi yahi sach hai. To k-th comparison theek rakha character `k` banaam rakha character `m - k + 1` hai, jo brute force ki k-th jodi hai. Pehla fail hone wala comparison pehli kharab jodi hai, uske original indexes ke saath. Agar `l` aur `r` ke milne se pehle koi fail nahi hota, to har jodi mil gayi.

Ab lalchaane wale galat raaste.

Pehla hai case ke saath compare karna. Small letters me likhi zyaadatar test lines par ye chalta hai. **Lekin ye galat jawab deta hai!** `TaT-tat` `T a T t a t` rakhta hai; pehli jodi `T` aur `t` hai, jo characters ki tarah alag hain, to ye `NO 1 7` print karta hai. Niyam kehta hai case ignore hota hai. Seekh: jab statement kahe ki 2 cheezein same ginti hain, to compare se pehle dono ko ek roop me badlo, yahan small letters.

Doosra hai sirf letters rakhna, jaise C++ me `isalpha` ya Java me `Character.isLetter` se. Ye natural lagta hai kyunki "palindrome" shabdon ka khel lagta hai. `Car 12 31 rac` par digits gayab ho jaate hain, line `carrac` jaisi dikhti hai, aur program `YES` bolta hai. Digits `2` aur `3` sach me alag hain. Sahi test hai "letter **ya digit**": C++ aur C me `isalnum`, Java me `Character.isLetterOrDigit` (dhyan do: ye non-English letters bhi maanta hai, par hamara input plain ASCII hai), Python me `str.isalnum`.

Teesra hai sirf spaces chhodna. Tab `Raja, jar!` `R` ko `!` se compare karta hai, aur jawab `NO 1 10` aata hai. Punctuation bhi chhodna hai. Test ko "kya ye rakha jaata hai?" ki tarah likho, "kya ye space hai?" ki tarah nahi. 32 punctuation marks hain aur 1 space; kya chhodna hai uski list banana hi wo jagah hai jahan bugs ghuste hain.

Chautha baareek hai, chhodne wala loop jo doosre pointer ke paar chala jaata hai. Bahut log loop aise likhte hain:

```
while l < r:
    while l < len(s) - 1 and s[l] is not kept: l = l + 1
    while r > 0 and s[r] is not kept: r = r - 1
    compare s[l] and s[r] ...
```

Andar wale loops line ke siron par rukte hain, doosre pointer par nahi. `?!` par rakhne ko kuch nahi: `l` index 1 tak bhaagta hai, `r` index 0 tak, wo ek doosre ko paar kar chuke hain, aur program `!` ko `?` se compare karke `NO 2 1` print karta hai. Jawab `YES` hai. Upar wale 3-branch loop me ye dikkat kabhi nahi hoti, kyunki har kadam ek hi `while l < r` ke andar hota hai. Agar tumhe andar wale loops pasand hain, to unhe bhi `l < r` ki seema do.

> **Note:** Two-pointer loop me, har jagah jo pointer hilaati hai use ye bhi check karna chahiye ki pointers ne ek doosre ko paar nahi kiya. Andar ka `while` jo ye bhool jaata hai, is pattern ki sabse aam off-by-one hai.

**C++: `isalnum` aur `tolower`, `unsigned char` cast ke saath.**

```cpp
bool keep(char c) {
    return isalnum((unsigned char)c) != 0;
}

string check(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (!keep(s[l])) l++;
        else if (!keep(s[r])) r--;
        else if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r]))
            return "NO " + to_string(l + 1) + " " + to_string(r + 1);
        else { l++; r--; }
    }
    return "YES";
}
```

2 C++ details. `r` `(int)s.size() - 1` hai: `s.size()` unsigned hai, aur khaali string par `s.size() - 1` ek bahut bade number par ghoom jaata. Hamari lines kabhi khaali nahi, par cast acchi aadat hai. Aur `isalnum` aur `tolower` ko `unsigned char` value milni chahiye; 127 se upar ka saada `char` kai compilers par negative hai, jo in functions ke liye undefined behaviour hai. Lines padhna: `getline(cin, line)` poori line spaces ke saath padhta hai; `t` ko bhi `getline` se padho, taaki pehli line ka bacha hissa ek khaali slogan na ban jaaye.

**Java: original `String` par `charAt`, koi copy nahi.**

```java
static boolean keep(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9');
}

static String check(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        if (!keep(s.charAt(l))) l++;
        else if (!keep(s.charAt(r))) r--;
        else if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r)))
            return "NO " + (l + 1) + " " + (r + 1);
        else { l++; r--; }
    }
    return "YES";
}
```

Yahan line sirf padhi jaati hai, kabhi badli nahi jaati, to `String` par `charAt` kaafi hai. Har line poori `in.nextLine()` se padho; token reader slogan ko uske spaces par tod dega. Jawab `StringBuilder` me ikatthe karo aur ek baar print karo: 10^4 alag `println` calls slow hain.

## Code likho

Agar walk-through saaf hai, to code chhota hai. Pehle sanity checks:

- Kya keep test saare letters aur saare digits maanta hai, aur kuch aur nahi?
- Kya comparison 1 case me hota hai, small ya capital?
- Kya har pointer ka kadam `l < r` ke andar hota hai?
- Kya print hui jagahen `l + 1` aur `r + 1` hain, original line me?
- Kya rakhne ko kuch na hone wali line `YES` print karti hai?
- Kya har line poori padhi jaati hai, spaces ke saath, aur kya theek `t` output lines hain?

[[code-tabs]]

Saare 5 programs original line par wahi 3-branch loop use karte hain aur pehle mismatch par 2 jagahen print karte hain. C har line `fgets` se `10^5 + 10` characters ke buffer me padhta hai aur line break hata deta hai. Python, JavaScript aur C++ line ke aakhir ka bhatka `\r` bhi hata dete hain, agar input file Windows line endings use kare.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur pointers ko chhodte, compare karte aur rukte dekhte hain.

[[visual:slogan-check-dry-run]]

Pehle slogan par `r` `!` chhodta hai, 3 jodiyan milti hain, `l` comma aur space chhodta hai, `r` ek space chhodta hai, aur pointers digit `1` par milte hain. Doosre slogan par `r` `!` chhodta hai aur sabse pehla comparison fail hota hai.

**Time complexity:** har line O(length), poore input ke liye O(5 · 10^5). Har loop kadam `l` ko right ya `r` ko left hilata hai, aur gap `length - 1` se shuru hota hai, to ek line apni length se kam kadam leti hai. Input padhna sabse bada kharcha hai.

**Space complexity:** line ke alawa O(1) extra. Brute force line jitni lambi list rakhta hai.

Dilchasp observations:

- **Pointers ke paas pehle se original jagahen hain.** Isi liye yahan `NO i j` output ka koi extra kharcha nahi, jabki brute force ko unhe store karna padta hai.
- **Chhodna wahi pattern hai jo `reverse-vowels-only` me tha.** Sirf kaam badla: swap ki jagah compare.
- **Pehli failure par ruko.** Jaise hi jodi alag ho, loop return kar sakta hai.
- **Odd ginti ke rakhe characters beech me ek chhodte hain.** Wo khud se jodi banata hai aur kabhi check nahi chahiye.
- **"Kya rakhna hai" "kya chhodna hai" se zyada surakshit hai.** 3 ranges ka keep test poora hai; punctuation ki skip list galat hona aasan hai.

Humne kaise test kiya:

- Brute force, jagahon ke saath rakhi list, ne har chhota test check kiya.
- Jo lines sirf case ignore karne par palindrome hain wo case-sensitive compare pakadti hain.
- Jin lines me sirf 2 digits alag hain wo sirf letters rakhna pakadti hain.
- Milte letters ke beech punctuation se bhari lines sirf spaces chhodna pakadti hain.
- Bina rakhne layak characters wali lines, jinke 2 siron par alag marks hain, paar jaane wale skip loops pakadti hain.
- 10^5 characters ki lines, aur 10^4 chhoti lines, speed aur line padhna check karti hain.

Aam galtiyan:

- Case ke saath compare karna.
- Digits phenk dena.
- Sirf spaces chhodna.
- `l < r` seema ke bina andar wale skip loops.
- 0-based jagahen, ya saaf copy ki jagahen print karna.
- Slogan ko token reader se padhna, jo pehle space par ruk jaata hai.

Is chapter ke jude problems: `reverse-vowels-only` (wahi chhodne wala loop, compare ki jagah swap ke saath), `is-subsequence-word` (ek hi disha me chalne wale two pointers), aur `two-strings-backspace-compare` (two pointers jo 2 strings ko peeche se chalte hain aur mitaaye gaye characters chhodte hain).

Interview ke agle sawaal:

- **Agar palindrome banane ke liye 1 character mitaaya ja sake?** Pehli kharab jodi par `l` ko chhodkar ya `r` ko chhodkar try karo, aur baaki ko usi loop se check karo. Ye ab bhi O(length) hai.
- **Agar sirf pehli nahi, balki kitni jodiyan fail hoti hain wo print karna ho?** Pehle mismatch par return mat karo; use gino aur dono pointers andar le aao.
- **Agar text Unicode ho?** "Letter" aur "case" mushkil ho jaate hain: kuch letters ka case badalne par unki length badal jaati hai. Aisi library use karo jo niyam jaanti ho.
- **Agar line memory me rakhne ke liye bahut lambi ho, par use dono siron se padh sako, jaise file?** Two-pointer loop 2 file positions ke saath chalta hai, kyunki use har sire par 1 character se zyada kabhi nahi chahiye.
- **Agar bahut saare sawaal poochhen "kya jagah a se jagah b tak ka hissa saaf palindrome hai"?** Har sawaal par ek loop O(length) leta hai. Bahut sawaalon ke saath saaf text ki hashing har ek ka O(1) me jawab deti hai, par wo baad ka chapter hai.

**Revision card:** `l = 0`, `r = len - 1`; jab tak `l < r`: na-rakha `s[l]` chhodo; warna na-rakha `s[r]` chhodo; warna small case me compare: alag → `NO l+1 r+1`, same → dono hilao. Aakhir me → `YES`. Letters aur digits rakho; case ignore karo.

**Original line par chalne wale two pointers jodi aur jagahen dono sambhaalte hain: har pointer ko jo nahi ginta use chhodne do, har kadam `l < r` ke andar rakho, aur pehli alag jodi par ruk jao.**
