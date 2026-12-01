## Samasya

**Har line me letters, digits, spaces aur punctuation hain. Sirf letters aur digits rakho, capital aur uske small letter ko barabar maano, aur batao ki line dono ends se same padhi jaati hai ya nahi. Function `isCleanPalindrome(line)` likho, aur koshish karo ki saaf copy na banani pade.**

```text
Input        Output
2            YES
Top spot!    NO
Rotor 2
```

`Top spot!` `T o p s p o t` rakhta hai, jo `T` ko `t` ginne par `topspot` hai. Ye dono taraf se same padha jaata hai, to `YES`. `Rotor 2` `rotor2` rakhta hai. Pehla character `r` hai aur aakhri `2`, to `NO`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Saaf kiye" palindrome me teen chhupe niyam hain: kaunse characters rakhe jaate hain, kya case maayne rakhta hai, aur kuch na bache to kya hota hai. Shuru karne se pehle teeno saaf kar lo, kyunki har ek alag bug hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **lines** milti hain, aur har ek andar spaces wali **poori line** hai. Poori lines padhni hain, words nahi.
- Line me **letters** (small aur capital), **digits**, **spaces** aur **punctuation** hain.
- Hum sirf letters aur **digits** **rakhte** hain. Baaki sab **chhoda** jaata hai: jaise wo wahan ho hi nahi.
- Capital aur uska small letter **barabar** hain: `T`, `t` se match karta hai.
- Rakhe gaye characters **dono ends se same** padhe jaane chahiye.
- Jis line me **kuch nahi bachta** wo palindrome ginti hai: `YES`.
- Lines lambi hain, `10^5` characters tak, to hume **ek walk** chahiye aur, ho sake to, **koi extra string nahi**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isCleanPalindrome(const string& line) {
    // compare the kept characters from both ends,
    // skipping everything that is not a letter or a digit
    return true;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek poori line), bahar kya aata hai (true ya false), aur ye ki ye lesson wala palindrome check hai, ek extra cheez ke saath: kuch characters jinke upar se kudna hai.

### Line ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**. Usme kam se kam 1 character hai, aur wo space se shuru ya khatam nahi hoti.
- Kya beech me spaces ho sakte hain? **Haan**, kitne bhi.
- Kya capitals ho sakte hain? **Haan**. Wo apne small letters se match karte hain.
- Kya digits ho sakte hain? **Haan**, aur digits **rakhe** jaate hain. Unhe doosre digits se match karna hota hai.
- Kya line sirf punctuation ho sakti hai? **Haan**. Tab kuch nahi bachta.
- Kitni lambi ho sakti hai? **10^5 characters tak**, aur saari lines milakar `5·10^5` tak.

### Characters ke baare me sawaal

- Kya `'` (apostrophe) letter hai? **Nahi**. Sirf `a` se `z`, `A` se `Z` letters gine jaate hain.
- Kya digit kisi letter se match karta hai? **Nahi**. `1` sirf `1` se match karta hai.
- Kya `0`, `O` se match karta hai? **Nahi**. Ek digit hai, doosra letter.

> **Note:** "Kya digits rakhe jaate hain?" chhota sawaal lagta hai, par ye `Rotor 2` jaisi line ka jawab badal deta hai. Agar sirf letters rakhoge to `YES` kahoge; niyam `NO` kehta hai. Hamesha poochho ki safai ke baad kaunse characters bachte hain.

### Output ke baare me sawaal

- Har line ke liye ek word: `YES` ya `NO`, capitals me.
- Kya hamesha jawab hai? **Haan**. Khaali saaf text ka bhi ek jawab hai: `YES`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Top spot!        ->  YES
```

**Kyun ye example?** Ek end par capital, beech me space, aur doosre end par punctuation. Teeno ko sambhalna hai, aur jawab `YES` hai, to ek bhi chook ise `NO` bana deti hai.

```text
Rotor 2          ->  NO
```

**Kyun ye example?** Digit ke bina ye palindrome `rotor` hota. Ye us hal ko pakadta hai jo digits ko punctuation ke saath phenk deta hai.

```text
.,!?             ->  YES
```

**Kyun ye example?** Kuch nahi rakha jaata. Pointers ko bina kabhi compare kiye sab ke upar se kudna hai, aur jawab `YES` hona chahiye, crash ya `NO` nahi.

```text
ab,ba.           ->  YES
```

**Kyun ye example?** Punctuation aaine jaisa nahi hai: beech me comma aur sirf end par dot. Jo hal sirf spaces chhodta hai wo `a` ko `.` se compare karta hai aur `NO` kehta hai.

Haath se chalane ke liye hum `Top spot!` lenge. Isme har tarah ka character hai, aur ye itna chhota hai ki dimaag me rahe.

Kuch observations:

- Maayne rakhte hain rakhe gaye characters. Agar unhe likh lein, to samasya lesson wala saadha palindrome check ban jaati hai.
- Chhode jaane wale characters **kahin bhi** ho sakte hain: ends par, beech me, lagaatar kai, aur aaine wali jagahon par nahi.
- Case sirf letters ke liye maayne rakhta hai. Capital ko uske small letter me badalna, `ch − 'A' + 'a'`, `T` aur `t` ko ek hi character bana deta hai.
- Hume har character ko kam se kam ek baar dekhna hai, kyunki koi bhi ek mismatch wala letter ho sakta hai. To sabse achha jo mil sakta hai wo `O(n)` hai.

### Brute force

Sabse seedha idea pehle observation se aata hai: **saaf text banao**, phir use jaancho. Line par ek baar chalo aur har letter aur digit, small karke, ek nayi string me copy karo. Phir us string ko uske ulte se compare karo.

```python
clean = ""
for ch in line:
    if is_alnum(ch):
        clean += to_lower(ch)
return clean == clean[::-1]
```

Chalo ise `Top spot!` par haath se chalate hain, index 0 se. Index 0 `T` hai, `t` ki tarah rakha. Index 1 `o`, index 2 `p`, rakhe. Index 3 space hai, chhoda. Index 4 `s`, index 5 `p`, index 6 `o`, index 7 `t`, rakhe. Index 8 `!` hai, chhoda. To `clean = "topspot"`. Iska ulta `"topspot"` hai, wahi, to `YES`.

`Rotor 2` par saaf text `"rotor2"` hai, aur ulta `"2rotor"`. Ye turant alag hain, to `NO`.

Ye sahi hai, aur iska time `O(n)` hai. To aage kyun dekhein? Do wajah:

- Ye **do nayi strings** banata hai, saaf copy aur uska ulta, har ek line jitni lambi. `10^5` characters ki line ke liye bas haan ya nahi batane ke liye ye bahut extra memory hai.
- Ye hamesha **poori** line par chalta hai, tab bhi jab pehla rakha letter aur aakhri rakha letter pehle hi alag hain.

Chalo behtar hone ke aam raaste ginte hain:

- `O(n log n)` ka matlab sorting hota. Sorting kram tod deti hai, aur palindrome poora kram ke baare me hai. Nahi.
- `O(n)` time pehle se mil gaya. Jo abhi bhi sudhar sakte hain wo hai **space**: `O(1)` extra, bina kisi copy ke.
- Lesson ne hume ek auzaar diya jo **bina copy** ke palindrome jaanchta hai: andar ki taraf badhte do indices. Kya wo characters chhodna seekh sakta hai?

### Optimal

`i` ko baayen end par aur `j` ko daayen end par rakho. Jab tak `i < j`, teen cases hain:

1. `line[i]` letter ya digit **nahi** hai. Hamare liye wo hai hi nahi. `i` ko ek kadam daayen badhao, aur `j` ko waise hi chhodo.
2. Warna, `line[j]` letter ya digit nahi hai. `j` ko ek kadam baayen badhao, aur `i` ko waise hi chhodo.
3. Dono letters ya digits par khade hain. Dono ko small letters banao aur compare karo. Alag hain to jawab turant `NO`. Match karte hain to **dono** ko andar le aao.

Jab `i` aur `j` milein ya ek doosre ko paar karein, har rakha gaya joda match ho chuka hai, to jawab `YES` hai.

```python
def is_clean_palindrome(line):
    i = 0
    j = len(line) - 1
    while i < j:
        if not is_alnum(line[i]):
            i += 1
        elif not is_alnum(line[j]):
            j -= 1
        else:
            a = to_lower(line[i])
            b = to_lower(line[j])
            if a != b:
                return False
            i += 1
            j -= 1
    return True
```

Dono helpers chhote hain. `is_alnum(ch)` `a` se `z`, `A` se `Z` aur `0` se `9` ke liye true hai. `to_lower(ch)` capital ko uske small letter me badalta hai aur baaki sab, digits bhi, waise hi chhodta hai.

Chalo ise `Top spot!` par haath se chalate hain, index 0 se. Characters hain `T o p _ s p o t !` index 0 se 8 tak, jahan `_` space hai.

- `i = 0`, `j = 8`: `line[0] = 'T'` letter hai, `line[8] = '!'` nahi. Case 2: `j = 7`.
- `i = 0`, `j = 7`: `'T'` aur `'t'`. Small roop `t` aur `t`. Barabar. `i = 1`, `j = 6`.
- `i = 1`, `j = 6`: `'o'` aur `'o'`. Barabar. `i = 2`, `j = 5`.
- `i = 2`, `j = 5`: `'p'` aur `'p'`. Barabar. `i = 3`, `j = 4`.
- `i = 3`, `j = 4`: `line[3]` space hai. Case 1: `i = 4`.
- `i = 4`, `j = 4`: `i < j` false hai. Loop khatam. `true` lautao, to `YES`.

Teen comparisons, aur beech wala `s` kabhi kisi se compare nahi hua. Zaroorat bhi nahi: beech ka character hamesha khud se match karta hai.

Ab `Rotor 2`, characters `R o t o r _ 2` 0 se 6 tak:

- `i = 0`, `j = 6`: `'R'` aur `'2'`, dono rakhe jaate hain. Small roop `r` aur `2`. Alag. `false` lautao, to `NO`.

Ek comparison, aur kaam khatam. Brute force abhi bhi pehle poora saaf text banata.

Aur `.,!?`, characters 0 se 3 tak, koi bhi rakha nahi jaata:

- `i = 0`, `j = 3`: `'.'` rakha nahi jaata, `i = 1`. Phir `','` nahi, `i = 2`. Phir `'!'` nahi, `i = 3`.
- `i = 3 = j`: loop khatam. Koi comparison hua hi nahi. `true` lautao.

Kuch na bachne wali line ka niyam theek yahi hai. Hume koi special case nahi chahiye tha: loop khud sambhal leta hai.

> **Note:** Loop ke har round me **sirf ek cheez hoti hai**: `i` badhta hai, ya `j` badhta hai, ya match ke baad dono. Isiliye loop kabhi doosre pointer ke paar nahi ja sakta, aur har round `i` aur `j` ko paas laata hai. Jo loop `i` ko ek `while` me aur phir `j` ko doosre `while` me badhata hai wo bhi chal sakta hai, par har andar wale `while` ko apni `i < j` jaanch chahiye, aur ek bhoolna aasan hai.

#### Kachre par khadi side akeli kyun badhti hai

Ajeeb lag sakta hai ki `i` badhta hai jabki `j` rukta hai. Us saaf text ke baare me socho jo brute force ne banaya. Uska pehla rakha character uske aakhri rakhe character se match karna chahiye. Agar `line[i]` kachra hai, to wo pehla rakha character nahi, to wo kisi se joda nahi banata; hum use chhod dete hain. `j` rukta hai, kyunki `line[j]` shayad aakhri rakha character ho, aur uska jodidaar abhi mila nahi.

#### Teen galat raaste

Chalo chookon ko ikattha karte hain, kyunki har ek asli aadat hai.

- **Case na badalna.** Hum `line[i]` ko `line[j]` se waise hi compare karte hain. `Top spot!` par pehla comparison `'T'` aur `'t'` ka hai, jo alag characters hain, codes 84 aur 116, to code `NO` kehta hai. **Seekh: jab niyam kahe "case chhodo", to har comparison se pehle dono taraf ek hi case karo.**
- **Digits phenk dena.** Hum sirf letters rakhte hain, shayad `isalpha` jaisi jaanch se. Tab `Rotor 2` saaf hokar `rotor` banta hai aur code `YES` kehta hai. **Seekh: theek-theek padho ki kaunse characters rakhe jaate hain. "Letters aur digits", "letters" se alag set hai.**
- **Sirf spaces chhodna.** Spaces sabse dikhne wala kachra hain, to hum `' '` chhodte hain aur kuch nahi. Tab `ab,ba.` `a` ko `.` se compare karta hai aur `NO` kehta hai, aur `Top spot!` `T` ko `!` se compare karta hai. **Seekh: rakhe jaane wala set batao, phenke jaane wala nahi. "Letters aur digits rakho" chhota aur poora hai; "spaces, commas, dots, ... phenko" kabhi poora nahi hota.**

#### Recap

1. Do pointers, `i` baayen se aur `j` daayen se, jab tak `i < j`.
2. Letter ya digit ke alawa kisi character par khada pointer akela badhta hai.
3. Jab dono letters ya digits par hon, unke small roop compare karo: mismatch `NO` hai, match dono ko badhata hai.
4. Jab wo milein, `YES` hai. Khaali saaf text ko koi special case nahi chahiye.

Pseudocode me:

```text
i = 0, j = n - 1
while i < j:
    if line[i] not letter/digit: i = i + 1
    else if line[j] not letter/digit: j = j - 1
    else:
        if lower(line[i]) != lower(line[j]): return NO
        i = i + 1, j = j - 1
return YES
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum har line **poori** padhte hain, C++ me `getline` se (`t` wali line khatam karne ke liye ek extra `getline` ke baad) aur Java me `readLine` se?
- Kya `isAlnum` small letters, capitals **aur digits** maanta hai, aur kuch nahi?
- Kya `toLower` sirf `A` se `Z` badalta hai, aur digits ko chhod deta hai?
- Kya har round theek ek pointer badhata hai, ya match ke baad dono?
- Kya loop `i < j` par rukta hai, taaki beech ka character kabhi compare na ho aur pointers ek doosre ka kaam paar na karein?
- Kya kuch na bachne wali line ka jawab `YES` hai?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-dar-kadam dekhte hain: do rakhe gaye characters ka har comparison, aur har line ka jawab.

[[visual:clean-palindrome-dry-run]]

### Time complexity kya hai?

Loop ke har round me `i` ek badhta hai, ya `j` ek ghatta hai, ya dono. Wo `n − 1` door shuru hote hain aur milne par rukte hain, to zyada se zyada `n − 1` rounds hain, har ek `O(1)`. Time complexity har line ke liye `O(n)` aur saari lines ke liye `O(total characters)` hai. Mismatch ise bahut pehle rok sakta hai.

### Space complexity kya hai?

`O(1)` extra: `i`, `j` aur do characters. Brute force ko saaf copy aur uske ulte ke liye `O(n)` chahiye tha.

### Dilchasp observations

- Lesson wala palindrome check badla nahi; usne bas characters ke **upar se kudna** seekha. Kai "saaf ki gayi" string samasyaen aise hi chalti hain: pattern rakho, ek skip jodo.
- Pehle saaf text banana aur phir jaanchna ek bahut achha pehla idea hai. Ye ulajhi samasya ko jaani-pehchaani bana deta hai. Do-pointer wala tareeka wahi idea hai, bas copy hata di.
- Saaf text ka beech wala character kabhi compare nahi hota, bilkul saadhe check ki tarah.
- Kuch na bachne wali line ka jawab apne aap sahi aaya. Jab loop bina `if` ke kisi edge case ko sambhal le, to ye achha sanket hai ki loop ki shakal sahi hai.

### Aam galtiyan

- Case badle bina `'T'` ko `'t'` se compare karna.
- Digits ko kachra maanna, jo `Rotor 2` ko palindrome bana deta hai.
- Sirf spaces chhodna, taaki punctuation letter ki tarah compare ho.
- `cin >> s` ya `StringTokenizer` use karna aur poori line ki jagah ek word padhna.
- Do andar wale `while` loops bina apni `i < j` jaanch ke, jo sirf punctuation wali line par end ke paar ja sakte hain.
- Aisi library letter jaanch use karna jo doosri lipiyon ke letters bhi maan le. Yahan sirf `a` se `z`, `A` se `Z` aur `0` se `9` rakhe jaate hain.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter, ek punctuation mark, sirf case me alag do letters, sirf digits aur sirf punctuation wali lines, aise digits jo warna perfect palindrome ko tod dete hain, sirf ek taraf punctuation, beech me dot, `10^5` characters ki bahut lambi lines jo palindromes hain aur jo sirf ek jagah alag hain, aur bahut si chhoti random lines.

### Interview follow-ups

- "Pehle saaf copy ke saath karo, phir sudhaaro." Upar wala raasta theek yahi hai: `O(n)` space se `O(1)` space.
- "Pehla joda positions ka lautao jo match nahi karta." `false` ki jagah `i` aur `j` lautao.
- "Ek rakha character hatane ki chhoot do." Pehle mismatch par baayen wala ya daayen wala chhodkar dekho aur har taraf baaki jaancho, phir bhi `O(n)` me.
- "Unicode text." Tab letter jaanch aur case badalna mushkil hai, aur tum language ki library dhyan se use karoge.

### Judi samasyaen

`palindrome-word` wahi check hai bina kisi skip ke. `almost-palindrome-pairs` unhi do pointers se alag jodon ko ginta aur theek karta hai. `can-form-palindrome` alag sawaal poochhta hai: kya abhi ka kram same padha jaata hai ye nahi, balki kya koi kram aisa ho sakta hai.

**Seekh nayi baat ko purani se jodti hai: saaf kiya palindrome saadha do-pointer palindrome check hai, jisme kachre par khada pointer bas akela aage badh jaata hai.**
