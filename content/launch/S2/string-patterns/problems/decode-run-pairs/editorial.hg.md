## Samasya

**`r3g2b1` jaisa code ek lambe word ke liye khada hai, yahan `rrrggb`, par ek number `10^9` jitna bada ho sakta hai. Code aur ek jagah `k` (1 se gini) diye hain; lamba word likhe bina jagah `k` ka letter print karo. Function `kthChar(s, k)` likho.**

```text
Input                  Output
2                      g
r3g2b1 5               a
k12a1000000000 13
```

`r3g2b1` me jagah 1 se 3 par `r` hai aur jagah 4 se 5 par `g`, to jagah 5 par `g` hai. `k12a1000000000` me jagah 1 se 12 par `k` hai, to jagah 13 pehla `a` hai, chahe word me ek arab se zyada letters hon.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab samasya tumhe kuch "compressed" de, to pehla sawaal hamesha ye hai: kholne par wo kitna bada hai? Yahan jawab, `10^14`, poora hal tay kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain. Har ek me ek **code** aur ek number **`k`** hai.
- Code **jode** hai: ek small **letter**, phir uska **number**. Number me kai digits ho sakte hain, `10^9` tak.
- Code ek **lambe word** ke liye khada hai: har letter utni baar likha jitna uska number, kram se.
- Hume us word ki **jagah `k`** wala letter chahiye, jagah **1 se** ginte hue.
- Lambe word me `10^14` letters tak ho sakte hain, to use **banana nahi hai**.
- `k` aur totals `2^31` se aage jaate hain, to C++ aur Java me **64-bit** integers chahiye.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
char kthChar(const string& s, long long k) {
    // walk the pairs, read each number,
    // and find the pair that holds place k
    return '?';
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek chhota code aur ek bada number), bahar kya aata hai (ek letter), aur ye ki `k` ka type bilkul shuru se `long long` hai.

### Code ke baare me sawaal

- Kya code khaali ho sakta hai? **Nahi**. Usme kam se kam ek joda hai.
- Ek number kitna bada hai? **1 se 10^9 tak**, to 10 digits tak.
- Kitne jode? **Ek code me 10^5 tak.**
- Kya lagaatar do jodon me same letter ho sakta hai? **Haan**, jaise `a2a2`.

### `k` ke baare me sawaal

- Jagah kahan se shuru hoti hai? **1 se.** Jagah 1 pehla letter hai.
- Kya `k` bilkul aakhri letter ho sakta hai? **Haan**, `k` kul length ke barabar ho sakta hai.
- Kya `k` kul se bada ho sakta hai? **Nahi**. Hamesha jawab hai.
- `k` kitna bada ho sakta hai? **10^14 tak.** Ye `2147483647` se bahut aage hai, jo sabse bada `int` hai.

> **Note:** "Jagah 0 se shuru hoti hai ya 1 se?" ye sawaal har baar poochhna hai jab samasya "k-va" kahe. Yahan 1 hai, aur jis test me `k` kisi block ka aakhri letter ho wo use pakad lega jo ise 0 maanta hai.

### Output ke baare me sawaal

- Har sawaal ke liye ek letter.
- Hamesha small letter, kyunki `k` hamesha word ke andar hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
r3g2b1 5               ->  g
```

**Kyun ye example?** Chhote numbers, to hum word `rrrggb` likhkar aankh se jaanch sakte hain. Jagah 5 `g` jode ka **aakhri** letter hai, ek boundary.

```text
k12a1000000000 13      ->  a
```

**Kyun ye example?** Do digit ka number, aur ek arab letters ka joda. Is word ko kholne ke liye sirf ek sawaal ke jawab ke liye ek arab characters ki memory chahiye.

```text
a5b5 10                ->  b
```

**Kyun ye example?** `k` word ka bilkul aakhri letter hai. Jo code jagah 0 se ginta hai wo yahan end ke paar nikal jaata hai.

```text
m999999999n999999999o999999999p7 2999999998  ->  p
```

**Kyun ye example?** Pehle teen jode milkar `2999999997` letters hain, `2^31` se zyada. 32-bit total `p` tak pahunchne se pehle overflow ho jaata hai.

Haath se chalane ke liye hum `r3g2b1 5` lenge. Har kadam ko likhe hue word se jaanch sakte hain.

Kuch observations:

- Number `num` wala joda **agli `num` jagahen** bharta hai. Kaunsi jagahen bharta hai ye jaanne ke liye hume uske letters nahi, sirf uska number chahiye.
- Jode jagahen **kram se** bharte hain: pehla joda 1 se `num1` bharta hai, doosra `num1 + 1` se `num1 + num2`, aur aage.
- To sawaal hai: **kis jode ke jagahon wale block me `k` hai?**
- Kai digits wala number padhna `expand-compressed` jaisa hi hai: `num = num * 10 + digit`.

### Brute force

Sabse seedha idea: code ko lambe word me kholo, bilkul `expand-compressed` ki tarah, aur index `k − 1` ka letter padho (index 0 se, jagah 1 se shuru hoti hai).

```python
word = ""
for each pair (ch, num):
    word += ch * num
return word[k - 1]
```

Chalo ise `r3g2b1 5` par haath se chalate hain, pehle jode se. `r3` deta hai `rrr`, `g2` deta hai `gg`, `b1` deta hai `b`. Word `rrrggb` hai. Index `5 − 1 = 4` `g` hai. Sahi.

Ek naram roop word ko rakhta nahi par phir bhi us par chalta hai: har jode ke liye uske `num` letters par ek-ek karke kadam rakho, jagahen ginte hue jab tak ginti `k` na ho jaaye.

Dono sahi hain. Par size dekho. `k12a1000000000` par pehla roop ek arab baarah characters ki string banata hai, lagbhag 1 GB, ek sawaal ka jawab dene ke liye. Hamari memory limit 256 MB hai. Doosre roop ko memory nahi chahiye, par wo `k` kadam leta hai, aur `k` `10^14` ho sakta hai: `10^9` kadam prati second par bhi ye ek din se zyada hai.

Barbaadi kya hai? Dono **har letter** dekhte hain, par ek jode ke andar ka har letter same hai. Ek joda jagahon ka ek block hai, aur poore block ke upar se hum **ek kadam** me kud sakte hain. Chalo tez hone ke aam raaste ginte hain:

- `O(n log n)` ya binary search tab kaam aate jab **ek hi** code ke liye kai `k` poochhe jaate: chalte totals ek baar banao aur unme dhoondho. Yahan har code ka ek sawaal hai, to ye zaroorat se zyada hai.
- `O(code length)` matlab code par ek baar chalna, har jode par `O(1)` kaam. Yahi lakshya hai, aur ye input padhne jitna tez hai.

### Optimal

Jodon par ek-ek karke chalo. Har jode ke liye uska letter `ch` aur number `num` padho. Phir ek sawaal poochho: **kya jagah `k` is jode ke block me hai?**

- Agar `k <= num`, haan: jawab `ch` hai. Ruko.
- Warna, `num` jagahon ka poora block jagah `k` se **pehle** aata hai. Use chhodo: `k -= num`. Ab `k` **agle** jode ke shuru se jagahen ginta hai. Aage badho.

```python
def kth_char(s, k):
    n = len(s)
    i = 0
    while i < n:
        ch = s[i]
        j = i + 1
        num = 0
        while j < n and "0" <= s[j] <= "9":
            num = num * 10 + (ord(s[j]) - ord("0"))
            j += 1
        if k <= num:
            return ch
        k -= num
        i = j
    return "?"
```

Aakhri `return "?"` tak kabhi nahi pahunchte, kyunki `k` kabhi kul se bada nahi hota. Wo isliye hai ki har raasta kuch lautaye.

Chalo ise `r3g2b1` aur `k = 5` par haath se chalate hain, index 0 se:

- `i = 0`: `ch = 'r'`, `j` `3` padhta hai, `num = 3`. Kya `5 <= 3`? Nahi. Teeno `r` hamari jagah se pehle aate hain: `k = 5 − 3 = 2`. `i = 2`.
- `i = 2`: `ch = 'g'`, `num = 2`. Kya `2 <= 2`? Haan. `g` lautao.

Likhe hue word `rrrggb` se milao: jagah 5 doosra `g` hai. Aur `g` block ke andar `k = 2` theek yahi kehta hai: 2ra `g`.

Ab `k12a1000000000` aur `k = 13`:

- `i = 0`: `ch = 'k'`, `j` `1`, `2` padhta hai, to `num = 12`. Kya `13 <= 12`? Nahi. `k = 13 − 12 = 1`. `i = 3`.
- `i = 3`: `ch = 'a'`, `j` das digits padhta hai, `num = 1000000000`. Kya `1 <= 1000000000`? Haan. `a` lautao.

Do kadam, koi arab letters wala word nahi.

Aur `a5b5` aur `k = 10`, aakhri letter:

- `a5`: kya `10 <= 5`? Nahi. `k = 5`.
- `b5`: kya `5 <= 5`? Haan. `b` lautao.

Yahan `<=` wali jaanch maayne rakhti hai. `<` ke saath hum `b` block ko bhi chhod dete aur end se gir jaate.

Aakhir me `m999999999n999999999o999999999p7` aur `k = 2999999998`:

- `m`: kya `2999999998 <= 999999999`? Nahi. `k = 2000000000`.
- `n`: kya `2000000000 <= 999999999`? Nahi. `k = 1000000001`.
- `o`: kya `1000000001 <= 999999999`? Nahi. `k = 2`.
- `p`: kya `2 <= 7`? Haan. `p` lautao.

Dhyan do ki `k` sirf **neeche** jaata hai. Wo poore run ka sabse bada number ban kar shuru hota hai, aur wo pehli value pehle se `2^31` se aage hai, to use 64-bit variable me padhna zaroori hai.

> **Note:** Har skip ke baad `k` ka matlab hai "jagah, abhi wale jode ke shuru se gini". Ye ek vaakya dono niyam samjhata hai: `k <= num` kyunki joda apni jagah 1 se `num` tak rakhta hai, aur `k -= num` kyunki agla joda un `num` jagahon ke theek baad shuru hota hai.

#### 64-bit kyun, jabki har number `int` me aa jaata hai

Har number zyada se zyada `10^9` hai, jo `int` me aa jaata hai. Par `k` `10^14` ho sakta hai, aur use shuru se hi 64-bit variable me padhna hai. Hamara hal `k` se sirf **ghatata** hai, to `k` kabhi badhta nahi. `num` ke liye `int` kaafi hota: `1000000000` padhte hue `10^9` sirf aakhri digit par aata hai, abhi bhi `int` ke andar. Phir bhi hum `num` ko 64-bit rakhte hain, taaki `k <= num` aur `k -= num` kabhi `int` ko `long long` se na milaayein, aur agar baad ka version bade numbers de to code safe rahe.

Ek alag, natural plan ek chalta **total** rakhta hai aur `k <= total` compare karta hai. Ye plan theek hai **agar** total 64-bit ho. `int` total ke saath, example `m999999999n999999999o999999999p7` teen jodon ke baad `2999999997` ho jaata hai, jo `2147483647` se aage hai. Java me `int` ghoomkar negative ban jaata hai, har baad wale jode ke liye `k <= total` false hai, aur letter kabhi nahi milta. C++ me signed overflow aur bhi bura hai: behaviour undefined hai.

#### Teen galat raaste

Chalo chookon ko ikattha karte hain, kyunki har ek asli aadat hai.

- **Word kholna.** Ye har chhote test par chalta hai aur kai log yahi pehle likhte hain, kyunki `expand-compressed` ne theek yahi kiya tha. Yahan word me `10^14` letters tak hain. **Seekh: kuch banane se pehle poochho ki wo kitna bada hai. Agar banane ke liye bahut bada hai, to uske upar se kudne ka raasta dhoondho.**
- **32-bit total.** `int total += num` tab overflow hota hai jab code lagbhag `2.1·10^9` letters paar karta hai. **Seekh: jab value kai bade numbers ka jod ho, ya `10^14` tak di gayi ho, to loop likhne se pehle use 64-bit type do.**
- **Jagah 0 se ginna.** `if (k < num)` likhna `k` ko 0 se shuru hone wala index maanta hai. `x3y4` par `k = 3` ke saath ye `x` block chhodta hai aur `y` jawab deta hai; `k = 7`, aakhri letter, ke saath kuch bhi nahi milta. **Seekh: tay karo ki `k` jagah hai (1 se) ya index (0 se), use likh lo, aur block ka aakhri letter test karo.**

#### Recap

1. Ek joda `num` jagahon ka ek block hai. Hume uske letters kabhi nahi chahiye.
2. Jodon par chalo; har number `num * 10 + digit` se padho.
3. Agar `k <= num`, jawab ye letter hai. Warna `k -= num` aur aage badho.
4. `k` aur `num` 64-bit hain.

Pseudocode me:

```text
for each pair (ch, num) in order:
    if k <= num: return ch
    k = k - num
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `k` 64-bit integer ki tarah padha jaata hai (`long long`, `long`, `nextLong`)?
- Kya `num` bhi 64-bit hai, aur har jode ke liye `0` par reset hota hai?
- Kya andar wala loop number ke **saare** digits padhta hai, pehle `j < n` jaanchte hue?
- Kya jaanch `k <= num` hai, `k < num` nahi?
- Kya skip ke baad `i`, `j` par, agle letter par, kudta hai?
- Kya hum lamba word kabhi nahi banate?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko joda-dar-joda dekhte hain: letter, uska number, aur `k` kaise chhota hota hai jab tak koi joda use rakh na le.

[[visual:decode-pairs-dry-run]]

### Time complexity kya hai?

`i` aur `j` milkar code ka har character ek baar padhte hain, aur har joda apne digits ke alawa `O(1)` leta hai. To Time complexity har sawaal ke liye `O(code length)` aur saare sawaalon ke liye `O(total input)` hai. Ye `k` par ya lambe word ki length par bilkul nahi tiki. Brute force `O(length of the long word)` tha, `10^14` tak.

### Space complexity kya hai?

`O(1)` extra: kuch integers aur ek letter. Pehle brute force ko poore lambe word ke liye memory chahiye thi.

### Dilchasp observations

- `expand-compressed` aur ye samasya code ko ek hi tarah padhte hain. Farak ye hai ki har jode ke saath kya karte hain: wahan uske letters likhte hain, yahan sirf uska size use karte hain.
- "Poore block ke upar se ek kadam me kudo" aisi samasya ko harane ka aam tareeka hai jiska data bahut bada ho par shakal saadhi ho.
- Chalte-chalte `k` ka matlab badalta hai: har skip ke baad wo agle jode ke shuru se ginta hai. Har kadam ke baad variable ka matlab bolna off-by-one galtiyon ko door rakhta hai.
- Agar ek code ke kai sawaal hote, to hum chalte totals ek baar rakhte aur binary search use karte. Ye baad ka idea hai, par ye walk uska pehla aadha hai.

### Aam galtiyan

- Code ko lambe word me kholna.
- `k` ya chalte total ko 32-bit `int` me rakhna.
- `k <= num` ki jagah `k < num`.
- Har number ka sirf ek digit padhna.
- Har jode ke liye `num` ko `0` par reset karna bhoolna.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter ka ek joda, `k` pehle letter par, jode ke aakhri letter par, agle jode ke pehle letter par aur word ke bilkul aakhri letter par, lagaatar do jodon me same letter, ek digit aur das digits ke numbers, `k` `2^31` ke barabar aur usse aage, lagbhag `10^9` wale `72000` jodon ka code, aur ek test me `10^4` chhote sawaal.

### Interview follow-ups

- "Ek hi code par kai sawaal." Chalte totals ek baar banao (64-bit numbers ki tarah), phir har sawaal ka jawab binary search se `O(log pairs)` me do.
- "Jagah `a` se jagah `b` tak ke letters print karo." Is walk se `a` ka joda dhoondho, phir jagah `b` tak letters likho.
- "Code nested hai, jaise `2(ab3)`." Tab har hisse ka size pehle nikalte hain, aur wahi skip wala idea sizes par chalta hai.

### Judi samasyaen

`expand-compressed` wo word banata hai jise humne yahan banane se mana kiya. `compress-runs` word se ye codes banata hai. `longest-run-of-a-letter` word ko runs me padhta hai, usi tasveer ki doosri taraf.

**Seekh nayi baat ko purani se jodti hai: expand-compressed wala jode padhne ka loop, ek ghatane ke saath, 10^14 letters ke word me bina use likhe letter dhoondh leta hai.**
