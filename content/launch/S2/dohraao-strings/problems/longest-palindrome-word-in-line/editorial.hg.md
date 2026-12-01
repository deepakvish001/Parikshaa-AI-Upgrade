## Samasya

**Lowercase words ki ek line. Sabse lamba word dhoondho jo palindrome ho aur use uski length ke saath print karo. Tie par pehla jeetta hai. Agar koi word palindrome nahi, to `NONE` print karo.**

```text
Input                       Output
naman ne madam se kaha      naman 5
```

`naman` aur `madam` dono length 5 ke palindromes hain. `naman` pehle aata hai, to wo jeetta hai. `ne`, `se` aur `kaha` palindromes nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Yahan module ke do auzaar milte hain: line ko words me todna, aur do indices se palindrome jaanchna. Baaki kaam niyamon me hai: "tie par pehla" aur "ek letter ginta hai".

Chalo statement ko uske **key hisson** me todte hain:

- Input **ek line** hai, **poori line** ki tarah padhi hui, words ke beech **single spaces**.
- Word **palindrome** hai jab wo dono taraf se ek jaisa padha jaaye. **Ek letter palindrome hai.**
- Palindrome words me hume **sabse lamba** chahiye.
- **Tie** par line me **pehla** jeetta hai.
- Agar **koi** palindrome word nahi, to hum `NONE` print karte hain.
- Warna hum **word aur uski length** print karte hain, beech me ek space.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
bool isPalindrome(const string& w) {
    // two indices from both ends
}

int main() {
    // read the line, split it into words
    // best = "" (no palindrome seen yet)
    // for each word w: if isPalindrome(w) and w is longer than best, best = w
    // print best and its length, or NONE
    return 0;
}
```

Andar ka code abhi nahi pata, par do kaam pata hain: ek function word ke liye haan ya nahi kehta hai, aur loop ab tak ka best jawab rakhta hai.

Check ke liye alag function kyun? Kyunki uska apna chhota loop hai, apne indices `i` aur `j` ke saath. Agar use words wale loop ke andar likhte, to ek jagah do loops aur chaar indices hote, aur galat wala reset karna aasan hai. Function se hum check ko akele `a`, `ab`, `aba` aur `abba` par jaanch bhi sakte hain, use karne se pehle.

### Line ke baare me sawaal

- Kya usme capital letters ya punctuation ho sakte hain? **Nahi**. Sirf `a` se `z` aur single spaces.
- Kya word ek letter ka ho sakta hai? **Haan**, aur wo word palindrome hai.
- Line kitni lambi ho sakti hai? **2·10^5 characters tak**, to ek word bhi bahut lamba ho sakta hai.
- Kya line me sirf ek word ho sakta hai? **Haan**.

### Output ke baare me sawaal

- Word print karna hai ya uski position? **Word**, phir uski length.
- Agar do palindromes ki sabse lambi length barabar ho? **Pehla wala.**
- Kya jawab `NONE` ho sakta hai? **Haan**, jab har word me kam se kam 2 letters hon aur koi palindrome na ho.

> **Note:** "Tie par kaunsa?" wo sawaal hai jo sabse zyada baar code ka ek character badalta hai: `>` ya `>=`. Jab bhi best value rakho, ye poochho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
naman ne madam se kaha       ->  naman 5
```

**Kyun ye example?** Isme same length ke do palindromes hain. Ye tie ka niyam jaanchta hai.

```text
nitin ne ek kahaani suni     ->  nitin 5
```

**Kyun ye example?** Sabse lamba word `kahaani` hai, aur wo palindrome nahi. Jawab ek chhota word hai. Ye "sabse lamba word lo aur use jaancho" wale idea ko todta hai.

```text
a bc de                      ->  a 1
```

**Kyun ye example?** Akela palindrome ek letter hai. Jo sochta hai "palindrome me kam se kam do letters chahiye", use yahan `NONE` milta hai.

```text
ab cd                        ->  NONE
```

**Kyun ye example?** Koi palindrome hai hi nahi. Ye jaanchta hai ki code `NONE` print kare, length 0 ke saath khaali word nahi.

```text
abcba abba                   ->  abcba 5
```

**Kyun ye example?** Ek palindrome ki length odd hai aur ek ki even. `abcba` me beech wala `c` kabhi kisi se nahi milaya jaata; `abba` me do indices ek doosre ko paar kar jaate hain. Jo check in do me se sirf ek shakal par chale, wo yahan fail hota hai.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, isme tie hai, aur aise words hain jo alag-alag letters par check me fail hote hain.

Kuch observations:

- Word palindrome hai ya nahi, ye sirf **usi word** par nirbhar hai. Baaki words se fark nahi padta.
- To hum words ko **ek-ek karke** left se right dekh sakte hain, aur **ab tak ka best palindrome** rakh sakte hain.
- Kyunki hum left se chalte hain, kisi length ka pehla palindrome baad walon se pehle dikhta hai. Agar `best` sirf tab badlein jab naya word **sakhti se lamba** ho, to tie par pehla hi rehta hai.
- Saare words milakar line se kam letters rakhte hain. To agar ek word jaanchna uski length jitna kharch kare, to sab jaanchna line ki length jitna.

Hum sabse achha kitna time ummeed kar sakte hain? Line ka koi bhi letter wo ho sakta hai jo palindrome tod de, to har sahi program ko har letter kam se kam ek baar dekhna hi padega. `L` characters ki line ke liye ye `O(L)` hai. To hum **ek walk** dhoondh rahe hain line par, har letter par thoda sa tay kaam. Isse dheema kuch bhi kahin na kahin mehnat barbaad kar raha hai.

### Brute force

Ek natural pehla idea jawab ki taraf se shuru hota hai: jawab lamba hai, to pehle sabse lambi mumkin length aazmao. `target` ko sabse lambe word ki length se `1` tak neeche lao, words ko left se scan karo aur us pehle word par ruko jisme theek `target` letters hon aur jo palindrome ho.

```python
longest = max(len(w) for w in words)
for target in range(longest, 0, -1):
    for w in words:
        if len(w) == target and w == w[::-1]:
            print(w, target)
            sys.exit(0)
print("NONE")
```

Chalo pehle example par haath se chalate hain, sabse lambi length se shuru karke:

- Sabse lambe word me `5` letters hain, to `target = 5`. Scan: `naman` me 5 letters hain, aur ulta `naman`, `naman` hi hai. Mil gaya. Print `naman 5`.

Ye jaldi hua, aur sahi hai: sabse badi length par pehla hit hi jawab hai, aur left se scan tie par pehla deta hai.

Chalo ise `nitin ne ek kahaani suni` par bhi chalate hain. Sabse lambe word me `7` letters hain. `target = 7`: `kahaani` me 7 letters hain, par ulta wo `iniahak` hai, to nahi. `target = 6`: kisi word me 6 letters nahi. `target = 5`: `nitin` me 5 letters hain aur wo palindrome hai. Print `nitin 5`. Phir sahi, par dhyaan do ki humne poori line teen baar scan ki.

Par ek buri line socho: `10^5` letters ka ek word jo palindrome **nahi**, aur bahut se chhote words. Tab `target` `10^5` se shuru hokar ek-ek neeche aata hai, aur **har** `target` ke liye hum saare words dobara scan karte hain. Ye poori line ke `10^5` scans tak hai: lagbhag `10^10` kadam. Bahut dheema.

Barbaadi kahan hai? Har scan wahi words dobara dekhta hai, sirf ek alag length ke baare me poochhne ke liye. Kisi word ke palindrome sawaal ka jawab har baar wahi hai.

### Optimal

To chalo har word ko **ek baar** dekhein, ek baar tay karein ki wo palindrome hai ya nahi, aur chalte-chalte best rakhein.

Pehle check. Ek index shuru par aur ek end par rakhte hain, aur dono ko ek doosre ki taraf chalate hain. Agar kabhi letters alag hon, to palindrome nahi. Agar indices mil jaayein ya ek doosre ko paar kar lein, to har joda mila.

```python
def is_palindrome(w):
    i = 0
    j = len(w) - 1
    while i < j:
        if w[i] != w[j]:
            return False
        i += 1
        j -= 1
    return True
```

Ek letter ke word ke liye `i = 0` aur `j = 0`, to loop kabhi nahi chalta aur jawab `True` hai. Ek letter wale niyam ke liye koi extra code nahi chahiye.

Phir words par walk:

```python
best = ""
for w in words:
    if is_palindrome(w) and len(w) > len(best):
        best = w
```

`best = ""` ka matlab "abhi tak koi palindrome nahi". Uski length `0` hai, to kisi bhi length ka pehla palindrome use badal deta hai.

Chalo `naman ne madam se kaha` par haath se chalate hain, word 0 se shuru karke:

- Word 0, `naman`. `i = 0, j = 4`: `n` aur `n` milte hain. `i = 1, j = 3`: `a` aur `a` milte hain. `i = 2, j = 2`: indices mil gaye. Palindrome. `5 > 0`, to `best = naman`.
- Word 1, `ne`. `i = 0, j = 1`: `n` aur `e` alag. Palindrome nahi.
- Word 2, `madam`. `m` aur `m`, `a` aur `a`, phir indices mil gaye. Palindrome. Par `5 > 5` false hai, to `best` `naman` hi rehta hai.
- Word 3, `se`. `s` aur `e` alag.
- Word 4, `kaha`. `k` aur `a` turant alag.

`best` `naman` hai, to hum `naman 5` print karte hain. Ye expected output se milta hai.

Ye kitna kaam hai? Ek word ka check har letter ko zyada se zyada ek baar dekhta hai, aur aksar pehle jode par ruk jaata hai. Saare words ka jod line ke letters se zyada nahi: `L` length ki line ke liye `O(L)`. Line padhna aur todna bhi `O(L)` hai.

> **Note:** Dono siron se do indices string patterns chapter ka palindrome auzaar hai. Isme word ki ulti copy nahi chahiye. Isse memory bachti hai, aur ye pehle mismatch par jaldi ruk sakta hai, jisse aam case tez hota hai.

Ek galat raasta dekhne laayak hai: "Hume sabse lamba palindrome chahiye, to sabse lamba word dhoondho aur use jaancho." Ye kifaayati lagta hai: kai ki jagah ek check. Ye pehla example paas kar deta hai, jahan sabse lamba word `naman` palindrome hai. `nitin ne ek kahaani suni` par sabse lamba word `kahaani` hai, check fail hota hai, aur code `NONE` print karta hai, jabki jawab `nitin` tha. **Seekh: "sabse lamba X jo Y ho" ka matlab pehle Y se chhaano, phir sabse lamba chuno. Pehle sabse lamba chun kar phir chhaanna ek alag sawaal ka jawab deta hai.**

Doosra galat raasta ek character ka hai. `len(w) >= len(best)` ke saath tie par `madam`, `naman` ko badal deta hai, aur code `madam 5` print karta hai. **Seekh: jab left se chalo aur pehla jeetna chahiye, to sirf sakhti se behtar par badlo.**

Do indices kyun, "word ulta karo aur milao" kyun nahi? Dono `O(len)` hain jab ulta achhe se bane, jaise C++ me `string(w.rbegin(), w.rend())` ya Java me `new StringBuilder(w).reverse()`. Par haath se likha ulta `r = r + c` ke saath har letter par string copy karta hai, aur `10^5` letters ke ek word par ye lagbhag `5·10^9` character copies hain. Do-index check kuch nahi banata, to usme ye jaal nahi.

Code likhne se pehle teen chhote masle bache hain:

1. **Line padhna.** Words ek line par hain, to hum use poora padhte hain (`getline` ya `nextLine()`) aur todte hain. C++ me `stringstream` `>>` se words deta hai; Java me `" "` ke saath `StringTokenizer`; Python me `line.split(" ")`.
2. **C++ me unsigned size.** `w.size() - 1` unsigned hai. `(int)w.size() - 1` likhne se `j` ek normal `int` rehta hai.
3. **Output ka format.** Word, ek space, phir length, ek line me. `NONE` capitals me hai aur uske baad koi length nahi.

Chalo jo mila uska recap karte hain:

1. Palindrome ka sawaal ek word ka hai, to hum words par ek baar chalte hain.
2. Do indices word ko zyada se zyada uski length me jaanchte hain, aur ek letter ke liye koi alag case nahi.
3. Strict `>` tie par pehla palindrome rakhta hai, aur `best = ""` end me `NONE` deta hai jab kuch na mile.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya line `getline` (C++) ya `nextLine()` (Java) se padhte hain? Haan. Phir `stringstream` ya `StringTokenizer` se todne par words milte hain.
- C++ me kya `j = (int)w.size() - 1` hai? Haan. Cast ke bina khaali string par `w.size() - 1` ek bahut bada number hota. Hamare words kabhi khaali nahi, par aadat surakshit hai.
- Kya strict `>` se milate hain? Haan.
- Kya `best` khaali rehne par `NONE` print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko word-dar-word dekhte hain: palindrome check aur ab tak ka best word.

[[visual:longest-palindrome-word-in-line-dry-run]]

### Time complexity kya hai?

Har word ek baar jaancha jaata hai, aur check har letter ko zyada se zyada ek baar dekhta hai. `L` characters ki line ke liye Time complexity `O(L)` hai, aur padhne-todne ke liye `O(L)`. Brute force worst case me `O(maxLen · L)` tha.

### Space complexity kya hai?

Line aur uske words ke liye `O(L)`. Check ko khud sirf do indices chahiye.

### Dilchasp observations

- Brute force ne jawab ki taraf se, length ke hisaab se dhoondha. Optimal input par ek baar chalta hai. Jab koi gun ek item ka ho, to items par ek walk aksar kaafi hai.
- Tie ka niyam aur chalne ka kram saath kaam karte hain: left se plus strict `>` matlab pehla jeetta hai. Right se plus `>=` ka matlab bhi pehla jeetna hota.
- `best = ""` ek saaf "abhi kuch nahi" value hai: uski length `0` kisi bhi asli word se haarti hai, aur end me batati hai ki `NONE` print karna hai.
- Check pehle mismatch par ruk jaata hai, to asli text par zyaadatar words sirf ek ya do tulna lete hain.

### Aam galtiyan

- Pehle sabse lamba word lena aur sirf use jaanchna.
- `>=` lagana, jo aakhri sabse lamba palindrome print karta hai.
- Ek letter ke word ko palindrome na maanna.
- `NONE` ki jagah khaali word aur `0` print karna.
- Har word ko `s = s + c` se nayi string me ulta karna, jo bahut lambe word par dheema hai.

### Tests har galat idea ko kaise pakadte hain

- Sirf sabse lamba word jaanchna tab fail hota hai jab sabse lamba word palindrome na ho: doosra sample, aur wo tests jinme lambe words fail hone ke liye bane hain.
- `>=` sabse lambi length ke har tie par fail hota hai, jaise pehla sample aur `abba noon deed`.
- Ek letter ke words chhodna tab fail hota hai jab akele letters hi palindromes hon, jaise `a bc de`, aur un tests par jo lambe non-palindromes aur kuch akele letters se bane hain.

### Edge cases jo hamare tests jaanchte hain

Ek word ki line, akela palindrome ek letter ka word, bina palindrome ki line, sabse lambe ke liye tie, sabse lamba word palindrome nahi, `10^5` letters ka ek palindrome word, aur `2·10^5` characters ki lines.

### Interview follow-ups

- "Agar case maayne na rakhe, to `Naman` bhi gine?" Check ke andar dono letters ka `tolower` milao.
- "Agar poore word ki jagah word ke **andar** sabse lamba palindrome chahiye ho?" Wo mushkil problem hai. Ek tareeka hai har centre aazmana aur do indices se bahar badhna: worst case me `O(L²)`.
- "Agar input me `t` lines hoti aur har ek ka jawab chahiye hota?" `t` padho, uski line ka bacha hissa khao, phir har line par naye `best = ""` ke saath wahi walk chalao.
- "Agar sabse lambi length ka har palindrome word kram se print karna hota?" Ek baar chal kar sabse lambi length nikaalo, phir dobara chalo aur us length ka har palindrome print karo.

**Reflection nayi seekh ko purane idea se jodta hai: do-index palindrome check aur arrays chapter ka running best, ek dhyaan se lagaye `>` se jude hue.**
