## Samasya

**Har line do me se ek kaam maangti hai. `E word`: barabar letters ke har run ko letter plus uski length likho, aur 1 ke run ko akela letter. `D code`: aise code ko wapas word banao, jahan count me kai digits ho sakte hain aur akela letter matlab 1.**

```text
Input        Output
3            a3bc2
E aaabcc     aaabcc
D a3bc2      z
E z
```

`aaabcc` me runs `aaa`, `b`, `cc` hain, to iska code `a3bc2` hai. `a3bc2` decode karne se word wapas milta hai. `z` length 1 ka ek run hai, to iska code bas `z` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. "Paas-paas ke same letter ka run" encoding ka clue hai: ye string patterns chapter ka run-length idea hai, 1 ke runs ke liye ek twist ke saath. Decoding nayi hai: ye string ke andar likhe numbers padhna maangti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **lines** milti hain. Har ek `E` ya `D` se shuru hoti hai, phir ek space, phir ek word ya code. Aur koi space nahi.
- **Encode**: **run** paas-paas ke barabar letters ka ek block hai. Length `r ≥ 2` ka run letter aur uske baad `r` ban jaata hai. Length `1` ka run **sirf letter** banta hai.
- **Decode**: letter ke baad digits matlab utni copies. Digits **kai** ho sakte hain: `p12` matlab baarah `p`. Jis letter ke baad **koi digit nahi**, uska matlab **ek** copy.
- Decode ke codes hamesha **isi niyam se bane** hote hain, to har likha count kam se kam `2` hai, aur paas-paas ke do runs ka letter same nahi hota.
- Hum **har input line ke liye ek line** print karte hain, usi kram me.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
string encode(const string& word) {
    // for each run: write the letter, and its length if the length is 2 or more
}

string decode(const string& code) {
    // for each letter: read all the digits after it as one number (none means 1)
    // and write that many copies of the letter
}

int main() {
    // read t; for each line read op and text
    // print encode(text) or decode(text)
    return 0;
}
```

Do functions, do kaam, ek seedha `main`. Andar ka code aage aata hai.

### Words aur codes ke baare me sawaal

- Kya words sirf lowercase letters hain? **Haan**. To code me har character ya letter hai ya digit, dono kabhi nahi.
- Word kitna lamba ho sakta hai? **10^5 letters tak**, aur saare words milakar zyada se zyada `6·10^5`. To output bada hai, aur dono kaam `O(length)` hone chahiye.
- Kya run 9 se lamba ho sakta hai? **Haan**, `10^5` tak. To count me 6 digits tak ho sakte hain.
- Kya code me `a1` ho sakta hai? **Nahi**. 1 ka run hamesha akela letter likha jaata hai.

### Output ke baare me sawaal

- Har input line ke liye ek line: `E` ke liye code, `D` ke liye word.
- Kya output kabhi khaali hota hai? **Nahi**. Har word me kam se kam ek letter hai, aur har code me bhi.

> **Note:** Decoder likhne se pehle hamesha poochho "yahan ek number me kitne digits ho sakte hain?". Agar jawab "ek se zyada" hai, to jo decoder ek character ko count padhta hai wo galat hai, chahe har chhota example chal jaaye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
E aaabcc        ->  a3bc2
```

**Kyun ye example?** Isme 3 ka run, 1 ka run aur 2 ka run hai. 1 ka run khaas case hai: wo `b` nikalna chahiye, `b1` nahi.

```text
D p12aq         ->  ppppppppppppaq
```

**Kyun ye example?** Count `12` me do digits hain. Ek baar me ek digit padho to ek `p` milta hai, phir ek "letter" `2`. Aur `a` aur `q` ka koi count nahi, to har ek ki ek copy.

```text
E mississippi   ->  mis2is2ip2i
```

**Kyun ye example?** Ye 1 aur 2 ke runs kai baar milata hai. Same letter `s` do alag runs me aata hai, aur har run alag likha jaata hai. Run **paas-paas** ke letters ki baat hai, word me letter ki saari copies ki nahi.

```text
D z             ->  z
```

**Kyun ye example?** Sabse chhota code: ek akela letter, koi digit nahi. Jis decoder ka digit loop kabhi nahi chalta, use bhi ek `z` likhna hai.

Haath se chalane ke liye hum pehla sample lenge: ek encode, uska decode, aur ek letter ka word.

Kuch observations:

- Encoding **runs** par walk hai: dhoondho run kahan shuru hota hai aur kahan khatam. Iske liye run-length auzaar do indices leta hai, run ki shuruaat par `i` aur pehle alag letter tak chalta `j`.
- Decoding **pieces** par walk hai: ek letter, phir zero ya zyada digits. Digits `num = num · 10 + (c − '0')` niyam se number banate hain, wahi trick jo digit string ko number banati hai.
- Dono walks sirf aage chalte hain. Har character tay baar dekha jaata hai, to dono kaam `O(length)` ho sakte hain.
- Output lamba hai, to use banana bhi `O(length)` hona chahiye: C++ me `+=`, Java me `StringBuilder`, Python me list aur `join`.

### Brute force

Ek seedha pehla idea: `(letter, count)` pairs ki list ke saath kaam karo, aur jawab ki string sabse aasan tareeke se banao, ek-ek piece `s = s + piece` se.

Encode ke liye word par chalo. Agar letter aakhri pair ke letter ke barabar hai, to uska count ek badhao; warna count `1` ke saath naya pair shuru karo. Phir har pair likho: letter, aur count sirf tab jab wo `1` se zyada ho.

Decode ke liye code par chalo. Letter naya pair shuru karta hai; digit aakhri pair ke count text ke end me judta hai. Phir har pair ke liye, uska letter word me utni baar jodo jitna count kehta hai, ek-ek letter: `word = word + letter`.

```python
word = ""
for c, digits in pairs:
    for _ in range(int(digits) if digits else 1):
        word = word + c
```

Chalo `a3bc2` ka decode haath se chalate hain, index 0 se shuru karke:

- `a` pair `(a, "")` shuru karta hai. `3` use `(a, "3")` banata hai.
- `b` `(b, "")` shuru karta hai. `c` `(c, "")` shuru karta hai. `2` use `(c, "2")` banata hai.
- Phailao: `a` teen baar se `aaa`; bina count ke `b` se `aaab`; `c` do baar se `aaabcc`.

Ye sahi hai. Dikkat speed ki hai. C++ me `s = s + c` ke saath, aur Java me `String +=` ke saath, har kadam poori string ki **nayi copy** banata hai. Word ko ek-ek letter karke `10^5` letters tak badhana lagbhag `10^5 · 10^5 / 2 = 5·10^9` characters copy karta hai. Ye "building strings" chapter ka jaal hai, aur `a100000` jaisa lamba run turant isme phansta hai.

### Optimal

Wahi do walks rakho, par runs aur pieces seedhe indices se padho, aur har jawab tez append se banao.

**Encode.** `i` ko run ki shuruaat par rakho. `j` ko `i` se tab tak chalao jab tak `word[j] == word[i]`. Ab run `word[i..j−1]` hai, length `run = j − i`. Letter likho, aur agar `run > 1`, to `run` text ki tarah likho. Phir kudo: `i = j`, agle run ki shuruaat.

```python
while i < len(word):
    j = i
    while j < len(word) and word[j] == word[i]:
        j += 1
    run = j - i
    piece = word[i] if run == 1 else word[i] + str(run)
    parts.append(piece)
    i = j
```

**Decode.** `i` par letter padho aur aage badho. Phir jab tak agla character digit hai, number badhao: `num = num · 10 + (c − '0')`. Agar koi digit nahi aaya, to `num` abhi bhi `0` hai, aur uska matlab ek copy. Letter ki `num` copies ek saath likho.

```python
while i < len(code):
    letter = code[i]
    i += 1
    num = 0
    while i < len(code) and "0" <= code[i] <= "9":
        num = num * 10 + (ord(code[i]) - ord("0"))
        i += 1
    if num == 0:
        num = 1
    parts.append(letter * num)
```

`if num == 0` wali line surakshit hai kyunki asli count kabhi `0` nahi hota: statement kehta hai har count kam se kam `2` hai.

Chalo pehle sample par dono haath se chalate hain, index 0 se shuru karke.

`aaabcc` encode:

- `i = 0`, letter `a`. `j` `3` tak jaata hai, jahan `b` shuru hota hai. `run = 3`. `a3` likho. `i = 3`.
- `i = 3`, letter `b`. `j` `4` tak jaata hai. `run = 1`. `b` likho. `i = 4`.
- `i = 4`, letter `c`. `j` `6` tak, end tak, jaata hai. `run = 2`. `c2` likho. `i = 6`, aur hum ruk jaate hain.

Code `a3bc2` hai.

`a3bc2` decode:

- `i = 0`: letter `a`, `i = 1`. Digit `3`: `num = 0 · 10 + 3 = 3`, `i = 2`. `aaa` likho.
- `i = 2`: letter `b`, `i = 3`. `c` digit nahi, to `num = 0`, jiska matlab `1`. `b` likho.
- `i = 3`: letter `c`, `i = 4`. Digit `2`: `num = 2`, `i = 5`, end. `cc` likho.

Word `aaabcc` hai. Aur `E z` se `z` milta hai: length 1 ka ek run.

`p12` ke liye digit loop do baar chalta hai: `num = 1`, phir `num = 1 · 10 + 2 = 12`. Baarah `p`.

Ye kitna kaam hai? Encoding me `j` sirf aage chalta hai, aur `i`, `j` par kudta hai, to har letter ek baar paar hota hai: `n` letters ke word ke liye `O(n)`. Decoding me `i` code ke har character par ek baar aage chalta hai, aur word ka har letter ek baar likha jaata hai: decoded length ke liye `O(n)`. Saari lines par ye `O(total length)` hai.

> **Note:** C++ me `parts.append(num, letter)` ek call me `letter` ki `num` copies jodta hai. Java me `append(letter)` ke loop ke saath `StringBuilder` bhi tez hai, kyunki `StringBuilder` har baar sab copy kiye bina badhta hai. Python me `letter * num` piece ek saath banata hai, aur `"".join(parts)` pieces ko ek pass me jodta hai.

Ek galat raasta dekhne laayak hai: "har run ko letter + count likho" wo run-length encoding hai jo bahut logon ko yaad hai, to `aaabcc` ban jaata hai `a3b1c2`. Ye ek bilkul theek code hai, par **ye wala** code nahi. **Seekh: jab problem ek jaana-pehchana niyam badle, yahan "1 ke runs akele", to code se pehle khaas case likh lo, aur apne pehle test me 1 ka run daalo.**

Doosra galat raasta, decoding me: letter ke baad sirf ek character ke liye `num = code[i] − '0'`. 10 se chhote runs wala har example chal jaata hai. `p12` ise tod deta hai: count `1` aata hai, aur phir `2` ko aise lete hain jaise wo letter ho. **Seekh: string ke andar ka number wahan khatam hota hai jahan digits khatam hote hain, ek character ke baad nahi. Jab tak agla character digit hai, loop chalao.**

Teesra: bhoolna ki koi digit nahi matlab `1`. Digit loop ke liye `num` ko `0` se shuru karna sahi hai, par agar uske baad seedhe `num` copies likh do, to har akela letter gaayab ho jaata hai aur `a3bc2` decode hota hai `aaacc`. **Seekh: jab koi loop zero baar chal sakta hai, to tay karo ki uski shuruaati value ka matlab kya hai.**

Chalo jo mila uska recap karte hain:

1. Encoding `i` aur `j` ke saath runs hai; 1 ka run sirf letter likhta hai.
2. Decoding "letter, phir uske saare digits" hai, `num = num · 10 + (c − '0')` ke saath, aur koi digit nahi matlab `1`.
3. Har jawab tez append se banta hai, to dono kaam `O(length)` hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Encoding me kya count sirf `run > 1` par likha jaata hai? Haan.
- Decoding me kya digit loop tab tak chalta hai jab tak agla character digit hai? Haan, to `12` aur `100000` poore padhe jaate hain.
- Kya gaayab count ko `1` maana jaata hai? Haan, `if num == 0: num = 1` se.
- Kya har run ke baad `i = j` kudte hain, taaki koi letter do baar na gine? Haan.
- Kya har jawab `+=`, `append` ya `join` se banta hai, aur saara output ek baar print hota hai? Haan.
- Kya `op` aur `text` do tokens ki tarah padhte hain? Haan: line par aur koi space nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har run jaise encode hota hai, har piece jaise decode hota hai.

[[visual:encode-and-decode-notes-dry-run]]

### Time complexity kya hai?

`n` letters ke word ka encoding `O(n)` hai, kyunki `j` kabhi peeche nahi jaata aur `i`, `j` par kudta hai. `n` letters ke word ka decoding `O(n)` hai, kyunki code ka har character ek baar padha jaata hai aur word ka har letter ek baar likha jaata hai. Saari lines par Time complexity `O(total length)` hai, zyada se zyada lagbhag `6·10^5` letters. `s = s + c` wala brute force C++ aur Java me har word ke liye `O(n²)` tha.

### Space complexity kya hai?

Ek jawab ke liye `O(n)`, aur agar print se pehle saara output jama karein to `O(total length)`.

### Dilchasp observations

- Encoding aur decoding wahi walk hain do dishaon me: runs se pieces, aur pieces se runs.
- 1 ke run ka akela letter code ko chhota banata hai, par iska matlab decoder ko "koi digit nahi" ek asli case ki tarah sambhaalna hai.
- `num · 10 + d` se number digit-dar-digit padhna wahi idea hai jo `stoll` ya `Long.parseLong`, haath se likha hua taaki pata rahe number kahan rukta hai.
- Code kabhi apne word se lamba nahi hota: 1 ka run 1 character deta hai, aur `r ≥ 2` ka run `1 + (r ke digits)` deta hai, jo zyada se zyada `r` hai.

### Tests har galat idea ko kaise pakadte hain

- `b1` likhna 1 ke run wali har encode line par fail hota hai, jo lagbhag har word hai.
- Ek digit padhna 10 ya zyada ke run wali har decode line par fail hota hai; lambe runs wale tests me aise bahut hain.
- Akele letter ko 0 maanna 1 ke run wali har decode line par fail hota hai, pehle sample se hi.

### Aam galtiyan

- Akele letters ke liye count `1` likhna.
- Count ka sirf ek digit padhna.
- Jis letter ka count nahi, uski zero copies likhna.
- Decoded word `s = s + c` ya Java `String +=` se banana, jo lambe runs ke liye bahut dheema hai.
- `i` ko `j` par na kudana, jisse wahi run uske doosre letter se dobara likha jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek letter ka word aur ek letter ka code, theek 9, 10, 99 aur 100 ke runs, `10^5` letters ka ek run (`a100000`), aise words jinme har run length 1 ka hai, 2 ke bahut runs wale words, mile-jule `E` aur `D` lines, aur ek test me lagbhag `6·10^5` letters ka output.

### Interview follow-ups

- "Kya code hamesha word se chhota hota hai?" Kabhi lamba nahi, jaisa upar dikhaya; barabar tab jab har run ki length 1 ya 2 ho.
- "Agar words me digits ho sakte?" Tab `a12` ka matlab saaf nahi rehta: kya `1` word ka hissa hai? Ek separator ya escape character chahiye hoga. Design se pehle poochho.
- "Kya tum jaanch sakte ho ki code valid hai?" Jaancho ki wo letter se shuru ho, counts me aage zero na ho aur wo kam se kam 2 hon, aur paas-paas ke runs ke letters alag hon.

**Reflection nayi seekh ko purane idea se jodta hai: encoding `i` aur `j` wala run-length walk hai, aur decoding characters chapter ka digit-dar-digit number, dono pichhle chapter ke building niyamon se tez bane.**
