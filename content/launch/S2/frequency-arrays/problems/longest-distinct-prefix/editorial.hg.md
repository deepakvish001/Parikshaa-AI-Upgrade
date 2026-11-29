## Samasya

**Hume `n` gaanon ke codes ki list milti hai, har ek `1` se `1000000` tak. Pehle gaane se shuru karke hum gaane kram se bajaate hain aur us pehle gaane se theek pehle rukte hain jo pehle hi baj chuka hai. Hume lautana hai ki kitne gaane baje, function `longestDistinctPrefix(a)` ke andar.**

```text
Input                Output
8                    5
4 9 2 7 5 9 1 3
```

Gaane `4 9 2 7 5` sab naye hain. 6th gaana `9` hai, aur `9` 2nd gaana tha. To `5` gaane bajte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do chhote jawab, "hissa kahan se shuru hota hai?" aur "repeat kitna peeche ho sakta hai?", poora tareeka tay kar dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume list ke kram me `n` **gaanon ke codes** milte hain. Codes dohra sakte hain.
- Bajne wala hissa hamesha **pehle gaane se shuru** hota hai. Hum kabhi baad se shuru nahi karte, aur kabhi koi gaana skip nahi karte. Jo hissa pehle element se shuru ho, use **prefix** kehte hain.
- Prefix us pehle gaane se theek **pehle** khatam hota hai jo pehle hi baj chuka hai. Wo repeated gaana **nahi** bajta, to wo gina nahi jaata.
- Repeat **door peeche** ho sakta hai. `1 2 3 1` me 4th gaana 1st ko repeat karta hai, aur unke beech do aur gaane hain.
- Agar koi gaana kabhi repeat nahi hota, to poori list bajti hai, aur jawab `n` hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int longestDistinctPrefix(const vector<int>& a) {
    // walk the songs from index 0
    // stop at the first song that was played before
    return length;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (codes, kram se), bahar kya aata hai (ek ginti), aur ki kaam hai **shuruaat se ek walk jo jaldi ruk sakta hai**.

### List ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 gaana hai.
- Kitni lambi ho sakti hai? **10^5 gaanon tak.**
- Kya sorted hai? **Nahi**. List ka kram hi bajne ka kram hai, aur wo maayne rakhta hai.
- Kya codes dohra sakte hain? **Haan**. Poori baat yahi hai.

### Har code ke baare me sawaal

- Kya code `0` ya negative ho sakta hai? **Nahi**. Codes `1` se shuru hote hain.
- Sabse bada code kya hai? **1000000.** Itna chhota ki har code ka ek box ban sake.

> **Note:** Ye sawaal chhote hain, par har jawab tareeka badal sakta hai. Agar codes `10^9` tak jaate, to har code ka ek box namumkin hota, aur hume hashing chahiye hoti, jo stage S3 me aati hai.

### Output ke baare me sawaal

- Ek number: bajne wale gaanon ki ginti.
- Sabse chhota jawab kya hai? **1**. Pehla gaana kabhi repeat nahi ho sakta, kyunki usse pehle kuch nahi baja.
- Sabse bada jawab kya hai? **`n`**, jab koi gaana repeat na ho.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek me hum aankh se wo pehla gaana dhoondhte hain jo pehle baj chuka hai.

```text
songs 5 5
answer 1
```

**Kyun ye example?** Ye repeat wali sabse chhoti list hai. 2nd gaana turant 1st ko repeat karta hai, to sirf `1` gaana bajta hai. Ye ye bhi dikhata hai ki jawab kabhi `0` nahi hota.

```text
songs 4 9 2 7 5 9 1 3
answer 5
```

**Kyun ye example?** Ye random jaisa hai, aur repeat **door peeche** hai: 6th gaana `9` 2nd gaane se milta hai, beech me teen gaane hain. Koi do padosi barabar nahi hain. Jo tareeka gaane ko sirf usse theek pehle wale gaane se milata hai, wo is repeat ke paas se seedha nikal jaayega.

```text
songs 9 8 7 6 5
answer 5
```

**Kyun ye example?** Kuch repeat nahi hota. Walk bina ruke list ke ant tak pahunchta hai, aur jawab `n` hona chahiye, `0` nahi.

```text
songs 1 2 3 1 2 3
answer 3
```

**Kyun ye example?** Kai gaane repeat hote hain, par sirf **pehla** repeat maayne rakhta hai. Walk 4th gaane par rukta hai, aur `2` aur `3` ke baad wale repeats kabhi dekhe hi nahi jaate.

Hum apne haath ke runs ke liye doosra example, `4 9 2 7 5 9 1 3`, lenge. Isme ek door ka repeat hai, aur repeat ke baad aise gaane hain jo jawab nahi badalne chahiye.

Kuch observations:

- Jawab sirf us **pehle** pal par nirbhar hai jab koi gaana wapas aata hai. Us pal ke baad baaki list maayne nahi rakhti.
- Gaane `i` par (index `0` se ginte hue), sirf ek sawaal hai: **kya `a[i]` pehle baja tha, `0` se `i - 1` tak kisi bhi index par?**
- Agar pehla repeat index `i` par hai, to indexes `0` se `i - 1` tak ke gaane baje. Ye theek `i` gaane hain. To **pehle repeat ka index hi jawab hai**.

### Brute force

Chalo index 0 se sabse seedhe idea se shuru karte hain: har gaane ke liye uske pehle ke **har** gaane ko peeche mudkar dekho.

`4 9 2 7 5 9 1 3` par:

- `i = 0`, gaana `4`: isse pehle kuch nahi. Naya.
- `i = 1`, gaana `9`: isse pehle `4` hai. Naya.
- `i = 2`, gaana `2`: isse pehle `4 9` hain. Naya.
- `i = 3`, gaana `7`: isse pehle `4 9 2` hain. Naya.
- `i = 4`, gaana `5`: isse pehle `4 9 2 7` hain. Naya.
- `i = 5`, gaana `9`: isse pehle `4 9 2 7 5` hain, aur `9` wahan hai. Ruko. Jawab `5`.

Code me:

```python
def longest_by_looking_back(a):
    for i in range(len(a)):
        for j in range(i):
            if a[j] == a[i]:
                return i
    return len(a)
```

Ye sahi hai. Par ek aisi list socho jisme kuch repeat nahi hota. Gaana `i` peeche `i` gaane dekhta hai, to kul kaam `0 + 1 + 2 + ... + (n - 1)` hai, lagbhag `n * n / 2`. `n = 10^5` ke saath ye lagbhag `5 * 10^9` checks hain. Bahut zyada slow.

Kya behtar ho sakta hai? Chalo time ke boxes ke baare me sochte hain:

- `O(n log n)` ka matlab aksar sorting hota hai. Par sorting list ka kram mita degi, aur ye samasya kram ke baare me hi hai.
- `O(n + top)` ka matlab list par ek walk, aur sambhav codes par kuch kaam. **Seen array** theek yahi deta hai, aur codes iske liye kaafi chhote hain.

> **Note:** Jaldi tay mat karo ki kaunsa idea chalega. Limits me fit hone wala har idea likh lo, phir har ek ko apne example par aazmao.

### Optimal

Brute force baar-baar poochhta hai "kya ye gaana pehle baja tha?" aur search karke jawab deta hai. **Seen array** iska jawab turant deta hai. `top + 1` boxes banao, jahan `top` sabse bada code hai, sab `0` par. Jab koi gaana baje, uska box `1` kar do. Ab "kya gaana `x` pehle baja tha?" bas itna hai "kya `seen[x]` `1` ke barabar hai?".

To walk ye hai: `0` se har `i` ke liye, `x = a[i]` dekho.

- Agar `seen[x]` `1` hai, to `x` pehle baja tha. Ruko, aur jawab `i` do.
- Warna `seen[x] = 1` karo aur aage badho.

Agar walk bina ruke khatam ho jaaye, to koi gaana repeat nahi hua, aur jawab `n` hai.

Chalo ise haath se chalate hain, index `0` se, `4 9 2 7 5 9 1 3` par. Yahan `top = 9`, to hum 10 boxes banate hain, `0` se `9` tak.

- `i = 0`, `x = 4`: `seen[4]` `0` hai. Naya. `seen[4] = 1` karo.
- `i = 1`, `x = 9`: `seen[9]` `0` hai. Naya. `seen[9] = 1` karo.
- `i = 2`, `x = 2`: `seen[2]` `0` hai. Naya. `seen[2] = 1` karo.
- `i = 3`, `x = 7`: `seen[7]` `0` hai. Naya. `seen[7] = 1` karo.
- `i = 4`, `x = 5`: `seen[5]` `0` hai. Naya. `seen[5] = 1` karo.
- `i = 5`, `x = 9`: `seen[9]` `1` hai. Pehle baj chuka! Ruko. Jawab `5`.

Rukne ke waqt boxes:

```text
v:     0 1 2 3 4 5 6 7 8 9
seen:  0 0 1 0 1 1 0 1 0 1
```

Ant ke gaane `1` aur `3` kabhi dekhe hi nahi jaate. Jawab `5` hai, brute force jaisa hi, par har gaane ki keemat ek search ki jagah ek box par ek nazar thi.

Ye hamesha sahi kyun hai, sirf hamare example par nahi? Jab hum bina ruke index `i` tak pahunchte hain, to indexes `0` se `i - 1` tak ke har gaane ka box `1` par set hai, aur koi aur box `1` nahi hai. To `seen[a[i]]` theek tab `1` hota hai jab `a[i]` `i` se pehle kisi index par aaya ho. Pehla `i` jahan ye hota hai wahi pehla repeat hai, aur usse pehle ke gaane, `i` gaane, bina repeat ka sabse lamba prefix hain. Agar hum baad me rukte, to prefix me `a[i]` do baar hota. Agar pehle rukte, to ek naya gaana chhoot jaata.

Ab galat raaston ko dekhte hain, kyunki har ek aisi galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: sirf padosi ko check karna.** Ek jaldi wala version sochta hai "repeat matlab do barabar gaane saath-saath" aur `if a[i] == a[i - 1]` likhta hai. `4 9 2 7 5 9 1 3` par koi do padosi barabar nahi, to ye ant tak chalta hai aur `8` jawab deta hai. **Par ye galat jawab hai!** 6th gaana `9` 2nd gaane ke roop me baj chuka tha. "Distinct" ka matlab hai **har** pehle wale gaane se alag, sirf pichhle wale se nahi. **Seekh: har pehle wale gaane ko yaad rakhne ke liye har code ka ek box rakho, sirf aakhri value nahi.**

**Galat raasta 2: ek kadam der se.** Ek aur version index `i` par repeat dhoondhta hai aur `i + 1` lautata hai, ye sochkar ki "index `i` matlab `i + 1` gaane". Hamare example par ye `6` jawab deta hai. Par 6th gaana hi repeated wala hai, aur wo **nahi** bajta. Baje hue gaane indexes `0` se `i - 1` tak hain, aur wo `i` gaane hain. **Seekh: rukne par wo gino jo rukne se pehle aaya, rukne wala khud nahi.**

**Galat raasta 3: bina repeat wala case bhool jaana.** Jo version `answer = 0` set karta hai aur use sirf repeat milne par badalta hai, wo `9 8 7 6 5` ke liye `0` print karta hai. Wahan jawab `5` hai, poori list. **Seekh: loop se bahar nikalne ke har raaste ka ek jawab chahiye. Jab walk bina ruke khatam ho, `n` lautao.**

Chalo jo mila uska saar dekhte hain:

1. `top + 1` size ka `seen` banao, sab `0`.
2. `i` ko `0` se `n - 1` tak chalo. Agar `seen[a[i]]` `1` hai, `i` lautao.
3. Warna `seen[a[i]] = 1` karo.
4. Agar walk khatam ho jaaye, `n` lautao.

Pseudocode me:

```text
top = largest code
seen = top + 1 boxes of 0
for i = 0 .. n - 1:
    x = a[i]
    if seen[x] == 1: return i
    seen[x] = 1
return n
```

Kya ye kaafi tez hai? `top` dhoondhna ek pass hai. Boxes banana zyada se zyada lagbhag `10^6` steps hai. Walk zyada se zyada `n = 10^5` steps hai, har ek ek box par ek nazar. Ye har language ke liye bahut chhota hai, Python bhi.

> **Note:** C me arrays globals ki tarah, `main` ke bahar, banaye jaate hain. Global array zeros se bhara shuru hota hai, aur function ke bahar ka bada array stack space khatam nahi karta. Java aur C++ me `new int[top + 1]` aur `vector<int>(top + 1, 0)` bhi zeros se bhare hote hain.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya seen array ka size sabse bada code **+ 1** hai? Haan, to sabse bade code wale gaane ka box hai.
- Kya hum `seen[x]` ko set karne se **pehle** dekhte hain? Haan. Agar pehle set karte, to har gaana repeat jaisa dikhta.
- Rukne par kya hum `i` lautate hain, `i + 1` nahi? Haan, repeated gaana nahi bajta.
- Loop ke baad kya hum `n` lautate hain? Haan, bina repeat wale case ka jawab mil gaya.
- Kya hum door peeche ke pehle wale gaane dekhte hain? Haan, box har gaane ko yaad rakhta hai, chahe kitna bhi peeche ho.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par walk dekhte hain: har naya gaana apna box bharta hai, aur walk us pehle gaane par rukta hai jiska box pehle se bhara hai.

[[visual:distinct-prefix-dry-run]]

### Time complexity kya hai?

`top` dhoondhne me `O(n)` lagta hai. Seen array banane me `O(top)` lagta hai. Walk me zyada se zyada `O(n)`, har gaane par ek box ki nazar. Kul milakar Time complexity `O(n + top)` hai, zyada se zyada lagbhag `1.1 * 10^6` steps.

### Space complexity kya hai?

Seen array ke liye `O(top)` extra, `top = 1000000` hone par lagbhag 4 MB `int`.

### Dilchasp observations

- Seen array ek count array hai jisme hume sirf ye dekhna hai ki box `0` hai ya nahi. Jis pal koi box `2` banne wala ho, hum ruk jaate hain.
- Jawab pehle repeat ka **index** hai. Indexes `0` se shuru hote hain aur ginti `1` se, aur yahan ye fark hamare kaam aata hai: index `i` se pehle theek `i` gaane hain.
- Walk aksar jaldi ruk jaata hai. `10^6` tak ke codes ki random list me pehla repeat aam taur par lagbhag ek hazaar gaanon ke baad aata hai, to zyada tar list kabhi padhi hi nahi jaati.
- `first-repeated-roll` poochhta hai **kaunsi** value pehle repeat hoti hai. Ye samasya poochhti hai **kahan** repeat hoti hai. Loop wahi hai; sirf lautai gayi value badalti hai.

### Aam galtiyan

- Sirf `a[i - 1]` check karna, jo us gaane ko chhod deta hai jo doosre gaanon ke baad wapas aata hai.
- Rukne par `i + 1` lautana, jo repeated gaane ko gin leta hai.
- Jawab `0` se shuru karna aur kabhi `n` na lautana, jo kuch repeat na hone par `0` print karta hai.
- `seen[x] = 1` ko check karne se pehle set karna, to har gaana repeat jaisa dikhta hai aur jawab hamesha `0` hota hai.
- `top + 1` ki jagah `top` boxes banana, to sabse bade code wala gaana array ke bahar likhta hai.

### Hamare tests kaunse edge cases check karte hain

Ek gaana; codes `1` aur `1000000`; har gaana ek jaisa; bilkul pehle gaane ka bilkul ant me repeat; padosi ka repeat; koi repeat nahi, `n` `100000` tak; lambi lists jahan koi do padosi barabar nahi par door ka gaana wapas aata hai; aur lists jahan pehle repeat ke baad kai gaane repeat hote hain.

### Related problems

- `first-repeated-roll`: wahi walk, par ye apne index ki jagah repeated value lautata hai.
- `all-distinct-check`: wahi walk, aur sawaal sirf itna hai "kya walk ant tak pahuncha?". Yahan ye hai "kya jawab `n` hai?".
- `how-many-unique`: **poori** list par bhare boxes ginta hai, sirf pehle repeat tak nahi.

### Interview follow-ups

- "Codes `10^9` tak jaate hain." Har code ka ek box namumkin hai. Hash set use karo, jo tum stage S3 me miloge; walk wahi rehta hai.
- "Hissa kahin se bhi shuru ho sakta hai, sirf pehle gaane se nahi. Bina repeat ka sabse lamba hissa dhoondho." Ab repeat aane par shuruaat ko aage khiskana padega. Ye sliding window ka idea hai, jo tum stage S4 me seekhoge.
- "Kai lists ka jawab do, ek ke baad ek." Saare `10^6` boxes har baar saaf karne ki jagah, baje hue gaanon ko dobara chalkar sirf apne set kiye boxes saaf karo.

**Reflection ek naye idea ko purane se jodta hai: seen array "kya ye pehle baja tha?" ko ek box ki nazar bana deta hai, aur pehle repeat ka index bina repeat ke sabse lambe prefix ki lambai hai.**
