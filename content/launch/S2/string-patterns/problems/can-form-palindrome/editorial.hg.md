## Samasya

**Har word ke liye tay karo ki uske letters ko badal kar palindrome ban sakta hai ya nahi. Agar haan, to `YES` aur dictionary order me sabse chhota aisa palindrome print karo; agar nahi, to `NO`. Function `smallestPalindrome(w)` likho.**

```text
Input        Output
2            YES aalmymlaa
malayalam    NO
chai
```

`malayalam` me `a` 4 baar hai, `l` aur `m` do-do baar, aur `y` ek baar. Sirf `y` ki ginti odd hai, to wo beech me jaata hai, aur sabse chhota kram `aalmymlaa` hai. `chai` me chaaron letters ek-ek baar aate hain, to koi bhi kram dono taraf se same nahi padha ja sakta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya me ek me do sawaal chhupe hain: kya palindrome **ban bhi sakta** hai, aur jab kai hon to **kaunsa** print karein? Dono zor se bolo, kyunki dono ko alag ideas chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Hume small letters ke `t` **words** milte hain.
- Letters ko **kisi bhi kram** me rakh sakte hain, par **har** letter **theek ek baar** use karna hai.
- Nateeja **palindrome** hona chahiye: dono ends se same padha jaaye.
- Agar koi kram kaam na kare, to `NO` print karte hain.
- Agar koi kram kaam kare, to **kai** ho sakte hain. Hum **dictionary order me sabse chhota** print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string smallestPalindrome(const string& w) {
    // decide if a palindrome is possible;
    // if yes, build the smallest one, else return ""
    return "";
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (same length ka palindrome, ya khaali string), aur ye ki input letters ka kram bilkul maayne nahi rakhta, sirf ye ki har letter kitni baar hai.

### Word ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Usme kam se kam 1 letter hai.
- Kya letter repeat ho sakta hai? **Haan**, kai baar.
- Word kitna lamba ho sakta hai? **5·10^5 letters tak**, saare words milakar bhi.
- Kya diye gaye letters ka kram maayne rakhta hai? **Nahi**. Hum aazaadi se kram badal sakte hain.

### "Sabse chhota" ke baare me sawaal

- Dictionary order kya compare karta hai? **Pehli jagah jahan do strings alag hon.** Jis string me wahan chhota letter ho wo pehle aati hai.
- Kya saare candidates ek hi length ke hain? **Haan**, har candidate saare letters use karta hai. To hum kabhi alag length ki strings compare nahi karte.

> **Note:** "Dictionary order me sabse chhota" haan/nahi wali samasya ko banane wali samasya bana deta hai. Jab bhi samasya "koi bhi" jawab maange, poochho ki kya sach me koi bhi chalega, ya sabse chhota, ya pehla. Yahan tests sirf ek theek string jaanch sakte hain.

### Output ke baare me sawaal

- `YES`, ek space, palindrome; ya akela `NO`.
- Palindrome kitna lamba hai? **Theek word jitna.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
malayalam   ->  YES aalmymlaa
```

**Kyun ye example?** Chaar alag letters, unme se ek odd. Ye beech wala letter aur a-se-z left half dikhata hai. Dhyan do ki `malayalam` pehle se palindrome hai, par sabse chhota nahi.

```text
bbaa        ->  YES abba
```

**Kyun ye example?** Do palindromes ban sakte hain, `abba` aur `baab`. Ye "sabse chhota" jaanchta hai.

```text
ab          ->  NO
```

**Kyun ye example?** Bina jawab ka sabse chhota word: do letters, har ek ek baar.

```text
zzzzaaa     ->  YES azzazza
```

**Kyun ye example?** Odd letter `a` 3 baar aata hai, to wo beech me hai **aur** uska har taraf ek joda hai. Jo hal sochta hai "odd letter sirf beech me jaata hai", wo uski do tiles kho deta hai.

Haath se chalane ke liye hum `malayalam` lenge. Isme ek odd letter, kai even letters, aur ek se zyada tarah ke letters wala left half hai, to har niyam dikhta hai.

Kuch observations:

- Length `n` ke palindrome me position `i` aur position `n − 1 − i` par **same letter** hota hai. To letters **aaine wale jodon** me aate hain.
- Agar `n` odd hai, to **beech** wali position khud se joda banati hai. Bina judwa ke letter ke liye ye akeli jagah hai.
- To palindrome tabhi ban sakta hai jab **har letter ki ginti even** ho, bas **zyada se zyada ek** odd ginti ho, jo beech me jaati hai.
- Right half left half se **tay** hota hai: wo uska aaina hai. To poore palindrome ko chhota banane ke liye hume sirf **left half** chhota banana hai.

### Brute force

Sabse seedha idea: letters ka har kram aazmao, har ek jaancho, aur sabse chhota palindrome rakho. Usse bhi behtar, kramon ko **dictionary order me** aazmao: a se z sorted letters se shuru karo, aur pehla palindrome jo mile wahi jawab hai.

```python
for p in all_arrangements_in_order(sorted(w)):
    if p == p[::-1]:
        return p
return ""
```

Chalo ise `bbaa` par haath se chalate hain, pehle kram se. Kram se kram hain `aabb`, `abab`, `abba`, `baab`, `baba`, `bbaa`. `aabb` palindrome nahi (`a` ke saamne `b`). `abab` nahi (`a` ke saamne `b`). `abba` hai. Ruko: jawab `abba` hai.

`ab` par kram hain `ab` aur `ba`, aur koi palindrome nahi, to `NO`.

Ye sahi hai. Par kaam gino. `n` alag letters ke word ke `n!` kram hote hain, aur har jaanch `n` ki. 10 letters ke liye ye `3628800` kram hain; 20 letters ke liye `2·10^18` se zyada. Hamare words me `5·10^5` letters tak hain. Ye idea 15 letters ka word bhi poora nahi kar sakta.

Brute force kya barbaad karta hai? Ye **kram** dekhta hai, par hamare observations kehte hain ki jawab sirf **ginti** par tika hai. Chalo tez hone ke aam raaste ginte hain:

- `O(n log n)` matlab letters ko sort karna. Isse a-se-z kram muft milta, par sorting abhi seekhi nahi, aur iski zaroorat bhi nahi padegi.
- `O(n)` matlab word par ek walk, har letter par `O(1)` kaam. Letters ko 26 boxes me ginna theek yahi hai.

To lakshya hai: ek baar gino, ginti se tay karo, aur ginti se hi jawab banao.

### Optimal

**Kadam 1: gino.** Word par ek baar chalo aur har letter ke liye box `ch − 'a'` me 1 jodo.

**Kadam 2: tay karo.** Gino ki kitne boxes me **odd** number hai. Ek se zyada ho to `""` lautao: kisi letter ke liye aaine wali jagah nahi.

**Kadam 3: sabse chhota banao.** Jawab hai `left + mid + reverse(left)`.

- `left` left half hai. Har letter `c` usme `cnt[c] / 2` copies deta hai, kyunki uski baaki aadhi copies aaine wali taraf jaati hain.
- `left` ko jitna ho sake chhota banane ke liye **chhote letters pehle aane chahiye**. To hum letters `a` se `z` tak likhte hain: pehle saare `a` jo left half ke hain, phir saare `b`, aur aise hi.
- `mid` wo ek letter hai jiski ginti odd hai, ya kuch nahi jab har ginti even ho. Uske jode (agar ginti 3, 5, ... ho) baaki letters ki tarah halves me hi jaate hain.

```python
def smallest_palindrome(w):
    cnt = [0] * 26
    for ch in w:
        cnt[ord(ch) - ord("a")] += 1
    odd = 0
    for c in range(26):
        if cnt[c] % 2 == 1:
            odd += 1
    if odd > 1:
        return ""
    left = ""
    mid = ""
    for c in range(26):
        if cnt[c] % 2 == 1:
            mid = chr(ord("a") + c)
        half = cnt[c] // 2
        if half > 0:
            left += chr(ord("a") + c) * half
    return left + mid + left[::-1]
```

Chalo ise `malayalam` par haath se chalate hain, index 0 se:

- Gino: `m a l a y a l a m` deta hai `a = 4`, `l = 2`, `m = 2`, `y = 1`, aur baaki har box `0`.
- Odd ginti: sirf `y`. `odd = 1`, jo chalta hai.
- `c` ko `a` se `z` tak chalao:
  - `a`: ginti 4, even. `half = 2`. `left = "aa"`.
  - `b` se `k`: ginti 0. Kuch nahi.
  - `l`: ginti 2. `half = 1`. `left = "aal"`.
  - `m`: ginti 2. `half = 1`. `left = "aalm"`.
  - `n` se `x`: ginti 0. Kuch nahi.
  - `y`: ginti 1, odd. `mid = "y"`. `half = 0`, left ke liye kuch nahi.
  - `z`: ginti 0.
- Nateeja: `"aalm" + "y" + "mlaa" = "aalmymlaa"`.

Jaancho: 9 letters, `malayalam` jaisi hi ginti, dono taraf se same. Badhiya.

Ab `chai`: ginti hai `a = 1`, `c = 1`, `h = 1`, `i = 1`. Chaar odd ginti, `odd = 4 > 1`, to hum `""` lautate hain aur `NO` print karte hain. Banane wala loop chalta hi nahi.

Aur `zzzzaaa`: `a = 3`, `z = 4`. Ek odd ginti. `a` par: odd, to `mid = "a"`, aur `half = 1`, to `left = "a"`. `z` par: `half = 2`, `left = "azz"`. Nateeja: `"azz" + "a" + "zza" = "azzazza"`. Teeno `a` use hue: har taraf ek aur ek beech me.

Aakhir me `bbaa`, do sambhav jawab wala example. Ginti hai `a = 2` aur `b = 2`, koi odd ginti nahi, to `mid` khaali rehta hai. `a` par: `half = 1`, `left = "a"`. `b` par: `half = 1`, `left = "ab"`. Nateeja: `"ab" + "" + "ba" = "abba"`. Brute force ko ise dhoondhne ke liye teen kram lage; ginti ne 26 boxes par ek walk me dhoondh liya, aur `5·10^5` letters ke word ke liye bhi utni hi jaldi dhoondhti.

Kisi bhi jawab ko haath se jaanchne ka jaldi tareeka: use ulta padho (wahi hona chahiye), uske letters gino (word se match hone chahiye), aur uska pehla half dekho (letters baayen se daayen kabhi neeche nahi jaane chahiye, jaise `a a l m`). Agar teeno sahi hain, to ye sabse chhota palindrome hai.

> **Note:** Ye sabse chhota kyun hai? In letters se bane kisi bhi do palindromes ko unke pehle farak par compare karo. Wo pehla farak left half me hota hai (ya beech me, jahan ek hi choice hai), kyunki right half bas aaina hai. Hamare left half me har jagah sabse chhota letter hai jo left half ke liye abhi bacha hai. Kisi doosre left half ke pehle farak par isse chhota letter nahi ho sakta, to koi doosra palindrome isse chhota nahi.

#### Zyada se zyada ek odd ginti kyun

Palindrome ko aaine wali jagahon ke jodon ki tarah socho: (0, n − 1), (1, n − 2), aur aage. Har jode me ek letter ki do copies hain. Agar `n` even hai, har jagah kisi jode me hai, to har letter ki ginti even hai. Agar `n` odd hai, beech ki jagah akeli hai, aur theek ek letter ki ek copy bina judwa ke hai: theek ek odd ginti. Dono cases me do odd ginti namumkin hain. Aur ulta bhi: agar zyada se zyada ek ginti odd hai, to hamara banane ka kadam hamesha safal hota hai. To niyam zaroori bhi hai aur kaafi bhi.

#### Teen galat raaste

Chalo chookon ko ikattha karte hain, kyunki har ek asli aadat hai.

- **Do odd letters ki chhoot dena.** `odd > 2` likhna ya jaanch bhoolkar bas bana dena aasan hai. `ab` par aisa code ek letter beech me rakhta hai, doosra kho deta hai, aur `YES b` print karta hai. **Seekh: palindrome ka ek hi beech hota hai. Baaki har letter ko judwa chahiye.**
- **Odd letter ko end me rakhna.** Code `left + reverse(left) + mid` banata hai. `nitin` par ye `in + ni + t = innit` hai, jo palindrome bhi nahi. **Seekh: beech wala letter halves ke beech jaata hai. Apna jawab ulta padhkar jaancho.**
- **Left half `z` se neeche `a` tak banana.** Nateeja sahi letters wala asli palindrome hai, to sahi lagta hai. Par `bbaa` deta hai `baab`, jo **sabse bada** hai. **Seekh: jab samasya dictionary order me sabse chhota maange, to har jagah sabse chhoti choice pehle rakho, aur iska matlab hai `a` se `z` chalna.**

#### Recap

1. Letters ko 26 boxes me gino.
2. Ek se zyada odd ginti: `NO`.
3. Left half: har letter `a` se `z`, `cnt / 2` baar. Beech: odd letter, agar ho. Right half: left half ulta.

Pseudocode me:

```text
count cnt[0..25]
if number of odd cnt[c] > 1: return ""
left = "", mid = ""
for c = 0 .. 25:
    if cnt[c] is odd: mid = letter c
    append letter c, cnt[c] / 2 times, to left
return left + mid + reverse(left)
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya 26 boxes **har** word ke liye naye hain?
- Kya jaanch `odd > 1` hai, taaki theek ek odd letter abhi bhi chale?
- Kya left half `a` se `z` chalta hai?
- Kya 3 ya zyada ginti wala odd letter bhi apne jode halves me daalta hai?
- Kya beech wala letter halves ke **beech** hai?
- Kya C++ me right half `string(left.rbegin(), left.rend())` se, aur Java me `new StringBuilder(left).reverse()` se banta hai, taaki `left` khud na badle?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har wo letter jo left half ko copies deta hai, beech wala letter, aur jawab.

[[visual:form-palindrome-dry-run]]

### Time complexity kya hai?

Ginna word par ek baar chalta hai: `O(n)`. Odd ginti jaanchna aur banana 26 boxes par chalte hain, aur jawab likhna `n` letters likhta hai: `O(26 + n)`. Time complexity har word ke liye `O(n)` aur saare words ke liye `O(total letters)` hai. Brute force `O(n! · n)` tha.

### Space complexity kya hai?

26 boxes ke liye `O(1)`, aur jo jawab lautate hain uske liye `O(n)`. Isse behtar nahi ho sakta, kyunki jawab me khud `n` letters hain.

### Dilchasp observations

- Letters ka diya gaya kram kabhi maayne nahi rakha. Sirf ginti ne rakha. Jab samasya aazaadi se kram badalne de, to aksar ginti hi poori kahani hoti hai.
- "Kya mumkin hai?" aur "sabse chhota banao" ne wahi ginti use ki. Ek walk ne sab de diya.
- Boxes par `a` se `z` chalna bina sorting ke sorted output paane ka tareeka hai, wahi trick jo `common-letters-two-words` me thi.
- Right half left half se tay hota hai. Samasya ko "sirf aadha hissa aazaad hai" tak chhota karna palindrome ka ek aam idea hai.

### Aam galtiyan

- Do ya zyada odd ginti ki chhoot dena.
- Odd letter ko beech ki jagah shuru ya end me rakhna.
- Left half ko `z` se `a`, ya input ke kram me banana.
- 3 ya zyada ginti wale odd letter ke jode gira dena.
- Pichle word ke boxes ko bina saaf kiye dobara use karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter ke, do barabar aur do alag letters ke words, bina odd ginti ke words, 1 aur 3 ki ek odd ginti wale words, do aur teen odd ginti wale words, har letter do baar, odd letter ka sabse chhota letter hona, `5·10^5` letters ka ek word, aur ek test me `10^4` chhote words.

### Interview follow-ups

- "Sirf YES ya NO batao." Kadam 1 aur 2 kaafi hain: `O(n)` time aur `O(1)` space.
- "Sabse bada palindrome print karo." Left half ko `z` se `a` chalao.
- "Kitne letters hatane honge taaki palindrome mumkin ho?" Ek ko chhodkar har odd ginti se ek letter hatana hoga: jawab `max(0, odd − 1)` hai.
- "Gino ki kitne alag palindromes mumkin hain." Iske liye left half ke kram ginne padenge, ye baad ka combinatorics wala sawaal hai.

### Judi samasyaen

`anagram-check` bhi sirf letters ki ginti compare karta hai. `palindrome-word` ek tay kram jaanchta hai; yahan kram chunna hamare haath me hai. `almost-palindrome-pairs` kram rakhta hai aur uski jagah letters badalta hai.

**Seekh nayi baat ko purani se jodti hai: anagrams wale 26 count boxes batate hain ki palindrome mumkin hai ya nahi, aur unhe a se z chalana sabse chhota palindrome banata hai.**
