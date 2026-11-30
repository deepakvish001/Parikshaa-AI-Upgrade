## Samasya

**Hume `n` lowercase words milte hain. Wo pairs `i < j` gino jinke words anagrams hain: same letters, har ek same baar. Barabar words ek pair ginte hain; koi word khud se pair nahi banata.**

```text
Input     Output
5         2
dil
lid
nadi
dina
din
```

`dil` aur `lid` ek pair hain. `nadi` aur `dina` doosra. `din` me jahan `dil` me `l` hai wahan `n` hai, to wo kisi se pair nahi banata.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. "Har letter theek utni baar" wala phrase clue hai: baat **letters ginne** ki hai, aur strings module me theek isi ke liye ek auzaar tha.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **words** milte hain, har line me ek, sirf **lowercase** letters.
- Do words jodi hain jab wo **anagrams** hon: `a` se `z` tak har letter ke liye, dono words me uski **ginti same** ho.
- Hum chits ke **pairs** ginte hain. Pair do **alag** chits hain, aur kram se fark nahi padta: `(1, 2)` aur `(2, 1)` ek hi pair hain.
- **Barabar words** bhi anagrams hain, to do chits jin par dono par `dil` likha hai, ek pair hain.

Jawab ek number hai. Chalo pehle program ka dhaancha likhte hain:

```cpp
array<int, 26> letterCounts(const string& w) {
    // 26 boxes, one per letter, filled from w
}

long long countAnagramPairs(const vector<string>& words) {
    // for every pair i < j: are the words anagrams? if yes, pairs++
    return 0;
}
```

Andar ka code abhi nahi pata. Par do kaam pata hain: ek word ka varnan karna, aur do varnan milana.

### Words ke baare me sawaal

- Kya word me capital letters ya digits ho sakte hain? **Nahi**. Sirf `a` se `z`, to `c − 'a'` hamesha `0` se `25` tak ka box hai.
- Word kitna lamba ho sakta hai? **1 se 20 letters**.
- Kya do words barabar ho sakte hain? **Haan**, aur wo pair ginte hain.
- Kya alag length ke words anagrams ho sakte hain? **Nahi**. Har letter ki ginti barabar matlab kul length barabar.

### Ginti ke baare me sawaal

- Kitne words? **2000 tak**.
- Jawab kitna bada ho sakta hai? Agar saare 2000 words ek doosre ke anagrams hon, to har pair ginta hai: `2000 · 1999 / 2 = 1999000`. Ye `int` me aa jaata hai, par aadat surakshit rakhne ke liye hum `long long` / `long` lete hain.
- Kya jawab `0` ho sakta hai? **Haan**, jab koi do words na milein.

> **Note:** "Zyada se zyada kitne pairs?" har pair ginne wali problem me poochhne laayak sawaal hai. Jawab `n · (n − 1) / 2` batata hai ki kaunsa type chahiye aur ek seedha double loop kitni tulna karega.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
dil  lid           ->  1
```

**Kyun ye example?** Ye sabse chhota asli pair hai: teen letters, wahi teen, alag kram me.

```text
ad  bc  da         ->  1
```

**Kyun ye example?** `ad` aur `bc` ki length same hai, aur agar har letter ko uski position dein (`a = 0`, `b = 1`, ...), to dono ka jod `3` aata hai. Phir bhi wo anagrams nahi: `ad` me ek `a` hai aur `bc` me koi nahi. Sirf `ad` aur `da` pair banate hain. Ye example har us "shortcut" ko todta hai jo har letter ki jagah ek total dekhta hai.

```text
aa  aa  aa         ->  3
```

**Kyun ye example?** Teen barabar words. Chits 1–2, 1–3 aur 2–3 teen pairs hain. Agar chit 1 ko khud se bhi ginte, ya 1–2 ke baad 2–1 bhi ginte, to alag number aata. Ye example ginne ka tareeka jaanchta hai, milane ka nahi.

```text
abc  xyz           ->  0
```

**Kyun ye example?** Yahan koi pair hai hi nahi. Program ko phir bhi `0` wali line print karni hai, khaali line nahi. Ye ye bhi dikhata hai ki same length ke do words me ek bhi letter common na ho, aisa ho sakta hai.

Haath se chalane ke liye hum pehla sample lenge. Isme do pairs hain, ek word jo kisi se nahi milta, aur do lengths ke words.

Kuch observations:

- Do words anagrams hain ya nahi, ye sirf is par nirbhar hai ki **har letter kitni baar** hai. Letters ka kram bilkul maayne nahi rakhta.
- To ek word ko **26 numbers** se bataya ja sakta hai: `a` ki ginti, `b` ki, ..., `z` ki. Do words theek tab anagrams hain jab unke 26 numbers position-dar-position barabar hon.
- Pairs saare `(i, j)` hain jinme `i < j`. Ek double loop jisme `j`, `i + 1` se shuru ho, har pair ko theek ek baar dekhta hai.
- `n = 2000` ke saath lagbhag `2·10^6` pairs hain. Computer ke liye ye chhota number hai, bas har pair sasta hona chahiye.

### Brute force

Sabse seedha idea: har pair `i < j` ke liye shuru se jaancho ki dono words anagrams hain ya nahi. Pehle lengths milao. Barabar hon, to `a` se `z` tak har letter ko dono words me gino aur milao.

```python
for i in range(n):
    for j in range(i + 1, n):
        a, b = words[i], words[j]
        if len(a) != len(b):
            continue
        same = True
        for ch in "abcdefghijklmnopqrstuvwxyz":
            if a.count(ch) != b.count(ch):
                same = False
                break
        if same:
            pairs += 1
```

Chalo pehle sample par haath se chalate hain, `i = 0` se shuru karke:

- `i = 0` (`dil`) aur `j = 1` (`lid`): lengths `3` aur `3`. Letter-dar-letter: `d` 1 aur 1, `i` 1 aur 1, `l` 1 aur 1, baaki har letter 0 aur 0. Anagrams. `pairs = 1`.
- `i = 0` aur `j = 2` (`nadi`): lengths `3` aur `4`. Anagrams nahi.
- `i = 0` aur `j = 3` (`dina`): lengths phir alag.
- `i = 0` aur `j = 4` (`din`): lengths `3` aur `3`. `d` 1 aur 1, `i` 1 aur 1, par `l` 1 aur 0. Anagrams nahi.
- `i = 1` (`lid`) wahi jawab deta hai jo `dil`: koi naya pair nahi.
- `i = 2` (`nadi`) aur `j = 3` (`dina`): lengths `4` aur `4`, har letter ki ginti barabar. `pairs = 2`.
- `i = 2` ke saath `j = 4`, aur `i = 3` ke saath `j = 4`: lengths alag.

Jawab `2` hai. Brute force sahi hai.

Ye kitna kaam hai? Lagbhag `n² / 2 = 2·10^6` pairs hain. Ek pair ke liye `a.count(ch)` poora word chalta hai, aur hum ye 26 letters tak aur dono words ke liye karte hain: `26 · 2 · 20 = 1040` kadam tak. Kul milakar worst case me lagbhag `2·10^9` kadam, jab bahut words ki length barabar ho. Ye bahut dheema hai.

Barbaadi kahan hai? Word `dil` ko dekho. Hum uske letters **har** us pair ke liye dobara ginte hain jisme wo hai: lagbhag 2000 baar. Par `dil` ke letters kabhi nahi badalte. Hum wahi 26 numbers baar-baar nikaal rahe hain.

### Optimal

To chalo har word ke 26 numbers **ek baar** nikaalein, rakh lein, aur har pair ke liye unhe sirf **milayein**. Ye 26 numbers word ka **signature** hain. Ye anagram lesson wala 26-box count array hai:

```python
def letter_counts(w):
    count = [0] * 26
    for c in w:
        count[ord(c) - ord("a")] += 1
    return count
```

Phir ginti signatures par ek seedha double loop hai:

```python
sigs = [letter_counts(w) for w in words]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if sigs[i] == sigs[j]:
            pairs += 1
```

Python me `sigs[i] == sigs[j]` do lists ko box-dar-box milata hai. C++ me do `array<int, 26>` `==` se isi tarah milte hain. Java me hum `Arrays.equals(sigs[i], sigs[j])` lete hain, kyunki do arrays par `==` sirf poochhta hai "kya ye wahi array object hai?".

Chalo pehle sample par haath se chalate hain. Pehle signatures, word 0 se shuru karke. Hum sirf wo boxes likhte hain jo zero nahi:

- Word 0, `dil`: `d:1 i:1 l:1`.
- Word 1, `lid`: `d:1 i:1 l:1`.
- Word 2, `nadi`: `a:1 d:1 i:1 n:1`.
- Word 3, `dina`: `a:1 d:1 i:1 n:1`.
- Word 4, `din`: `d:1 i:1 n:1`.

Ab pairs. `sigs[0] == sigs[1]`: haan, `pairs = 1`. `sigs[0]` ko `sigs[2]`, `sigs[3]`, `sigs[4]` se: nahi, kisi box me fark hai. `sigs[1]` baaki se: nahi. `sigs[2] == sigs[3]`: haan, `pairs = 2`. `sigs[2]` aur `sigs[3]` ko `sigs[4]` se: nahi, box `a` me 1 aur 0. Jawab `2` hai, brute force jaisa hi.

Ab kitna kaam hai? Signatures banana har word par ek walk hai: zyada se zyada `20 · n = 4·10^4` kadam. Milana `n² / 2` pairs guna zyada se zyada 26 boxes hai: lagbhag `5·10^7` seedhe kadam, aur zyaadatar tulna pehle alag box par ruk jaati hai. Ye time limit me aaraam se chalta hai.

Chalane se pehle kaise pata ki `5·10^7` theek hai? Ek mota niyam: C++ ya Java ka seedha loop ek second me lagbhag `10^8` aasan kadam karta hai, aur Python lagbhag `10^7`. Python me do lists par `==` interpreter ke apne tez code me chalta hai, to ek tulna lagbhag ek Python kadam ki padti hai, 26 ki nahi. Isse pair loop ke liye lagbhag `2·10^6` Python kadam aate hain: second ka ek chhota hissa. Brute force, `2·10^9` kadam par, C++ me bhi kai second lega. Code likhne se pehle ye andaaza batata hai ki pairs par double loop chalega ya nahi. Yahan chalega, kyunki `n` sirf `2000` hai. Agar `n` `10^5` hota, to `5·10^9` pairs hote, aur koi tulna itni sasti nahi ho sakti: tab hume is editorial ke end wala follow-up idea chahiye hota.

> **Note:** Ye wahi saudaa hai jo kai array problems me hota hai: thodi memory kharch karo (har word ke 26 numbers, kul `52000` numbers) taaki wahi kaam dobara na ho. Jab loop ke andar wahi value baar-baar nikal rahi ho, to poochho ki kya use loop se pehle ek baar nikaala ja sakta hai.

Ek galat raasta dekhne laayak hai: memory bachane ke liye kuch log word ko sirf do numbers se batate hain, uski length aur letters ka jod (`a = 0`, `b = 1`, ...). Ye chaalaak lagta hai, aur `dil` / `lid` paas kar deta hai. Par `ad` aur `bc` dono ki length `2` aur jod `3` hai. `aad` aur `abc` ka bhi. Do numbers 26 ki jaankari nahi rakh sakte. **Seekh: jo shortcut kai numbers ko kam numbers me dabaata hai, wo alag cheezon ko barabar dikha sakta hai. Bharosa karne se pehle, same shortcut value wale do alag inputs banane ki koshish karo.**

Doosra galat raasta ginne me hai, milane me nahi. Agar andar ka loop `for j in range(n)` ho aur sirf `j != i` jaancha jaaye, to har pair do baar ginta hai: ek baar `(i, j)` aur ek baar `(j, i)`. Agar wo `for j in range(i, n)` ho, to har word khud se bhi pair banata hai, jo `n` jod deta hai. **Seekh: bina kram wale pairs ke liye andar ka loop `i + 1` se shuru karo. Tab har pair theek ek baar dikhta hai, chhota index pehle.**

Code likhne se pehle teen chhote masle bache hain:

1. **Boxes ko reset karna.** Agar ek hi `count` array har word ke liye dobara use ho, to pichhle word ki ginti usme reh jaati hai. Har word ke liye zeros ka naya array isse bachata hai.
2. **Java me arrays milana.** `sigs[i] == sigs[j]` compile ho jaata hai, par references milata hai, to do alag arrays ke liye false hai, chahe har box barabar ho. `Arrays.equals` boxes milata hai.
3. **Jawab ka type.** Zyada se zyada `1999000` pairs `int` me aa jaate hain. Phir bhi hum `long long` / `long` lete hain, kyunki bade `n` ke saath wahi code overflow karega.

Chalo jo mila uska recap karte hain:

1. Anagrams sirf letters ki ginti par nirbhar hain, to word 26 numbers ban jaata hai.
2. Word ke 26 numbers kabhi nahi badalte, to hum unhe pair loop se pehle ek baar nikaalte hain.
3. Har bina kram wala pair `i + 1` se chalne wale `j` ke saath ek baar dikhta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har naye word ke liye har box `0` se shuru hota hai? Haan: `letterCounts` ki har call naya array banati hai.
- Kya box index `c − 'a'` hai, `0` se `25` tak? Haan, aur sirf lowercase letters aate hain.
- Kya andar ka loop `i + 1` se shuru hota hai? Haan.
- Kya arrays value se milate hain: C++ `array` ke liye `==`, Java me `Arrays.equals`? Haan.
- Kya jawab `long long` / `long` hai? Haan, chahe `1999000` `int` me aa jaata ho.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har signature banta hua, aur har milta hua pair.

[[visual:two-word-anagram-groups-dry-run]]

### Time complexity kya hai?

Signatures banana `O(n · L)` hai, har word me `L ≤ 20` letters. Milana `n · (n − 1) / 2` pairs ke liye `O(n² · 26)` hai. To Time complexity `O(n · L + 26 · n²)` hai. `n = 2000` ke saath ye zyada se zyada lagbhag `5·10^7` box checks hain. Brute force `O(n² · 26 · L)` tha, lagbhag 20 se 40 guna zyada.

### Space complexity kya hai?

Signatures ke liye `O(26 · n)`, aur words khud.

### Dilchasp observations

- Brute force aur optimal wahi pairs milate hain. Badla sirf ye ki ginti **kahan** hoti hai: pair loop ke andar, ya usse pehle ek baar.
- Alag length ke do words kisi na kisi box me hamesha alag hote hain, to alag length check ki zaroorat nahi: signature me length pehle se hai.
- Signature "ye do cheezein alag dikhti hain par same hain" ko "ye do lists barabar hain" me badalne ka tareeka hai. Ye idea tum baar-baar use karoge.
- Code se pehle `n² / 2 · 26` ke andaaze ne bataya ki double loop surakshit hai. Har pair loop ke liye ye andaaza aadat banao.

### Aam galtiyan

- Sirf length aur letters ka jod milana, jo `ad` aur `bc` ko anagrams bata deta hai.
- Andar ka loop `0` se shuru karna, jo har pair do baar ginta hai.
- Andar ka loop `i` se shuru karna, jo word ko khud se pair karta hai.
- Java me do arrays ko `==` se milana, jo do alag arrays ke liye hamesha false hai.
- Pair loop ke andar dono words ke letters dobara ginna, jo kaafi dheema hai.

### Tests har galat idea ko kaise pakadte hain

- Length-aur-jod wala shortcut doosre sample par aur un tests par fail hota hai jo khiskaaye letters se bane hain, jahan `ad` aur `bc` jaise words saath aate hain.
- Dono kram ginna har us jawab ko double kar deta hai jo `0` nahi, to wo lagbhag har test par fail hota hai.
- Word ko khud se pair karna `n` jod deta hai, to wo ek akele word par bhi fail hota hai: jawab `0` ban jaata hai `1`.

### Edge cases jo hamare tests jaanchte hain

Ek akela word (jawab `0`), do barabar words, ek hi 20-letter word ki 2000 copies (sabse bada jawab, `1999000`), bahut se words jinki length aur letters ka jod same hai par anagrams nahi, shuffle kiye words ke groups, sirf `a`, `b` aur `c` letters se bane words, aur 2000 words jinme koi do anagrams nahi.

### Interview follow-ups

- "Kya har pair milane se bach sakte ho?" Haan. Agar barabar signatures paas-paas rakhe jaayein, to `g` barabar words ka group ek saath `g · (g − 1) / 2` pairs deta hai. Unhe paas-paas rakhne ke liye **sorting** (stage S3) ya **hash map** (baad ka stage) chahiye, aur tab time lagbhag `O(n log n)` ya `O(n)` hai.
- "Agar words me capital letters ho sakte, aur `Dil` aur `lid` milne chahiye?" Box me daalne se pehle har letter ko lowercase karo. Pehle poochho ki case maayne rakhta hai ya nahi.
- "Agar pairs ginne ki jagah groups ki list banani hoti?" Words par chalo, aur har word ko us pehle wale word ka group do jiska signature same hai.

**Reflection nayi seekh ko purane idea se jodta hai: anagram check wala 26-box count ab ek signature ban jaata hai jo hum ek baar banate hain aur kai baar milate hain.**
