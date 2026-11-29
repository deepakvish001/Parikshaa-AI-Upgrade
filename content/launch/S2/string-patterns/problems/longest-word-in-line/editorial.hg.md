## Samasya

**Small-letter words ki ek line, unke beech kitne bhi spaces aur shayad kinaron par bhi. Sabse lamba word aur uski length print karo; tie par pehla. `longestWord(line)` likho.**

```text
Input:  "chai  and  samosa at   the canteen"
Output: canteen 7
```

Words me 4, 3, 6, 2, 3 aur 7 letters hain. `canteen` sabse lamba hai. Do aur teen spaces se koi fark nahi padta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab bhi "sabse bada" ya "sabse lamba" poocha jaaye, tie ke baare me zaroor poochho. Yahan jawab statement me hai: pehla jeetta hai. Yahi ek niyam tumhare code me `>` aur `>=` ke beech faisla karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek poori line** milti hai, to hum poori line padhte hain, spaces samet.
- Words **ek ya zyada spaces** se alag hain, aur spaces **shuru aur end** me bhi ho sakte hain.
- Hume **sabse lamba word** chahiye, aur hum **word aur uski length** print karte hain.
- Tie par **pehla** sabse lamba word jeetta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string longestWord(const string& line) {
    // read the words one by one,
    // keep the longest so far, return it
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek line), bahar kya aata hai (ek word), aur hume do purane idea chahiye: line ko words me todna, aur "ab tak ka best".

### Line ke baare me sawaal

- Kya line sirf spaces ki ho sakti hai? **Nahi**. Kam se kam 1 word.
- Words ke beech kai spaces? **Haan.**
- Shuru ya end me spaces? **Haan.**
- Capital letters ya digits? **Nahi**. Sirf small letters.
- Kitni lambi? **10^5 characters tak**, to ek word bahut lamba ho sakta hai.

> **Note:** Jawab ek word hai, index nahi. Word ko hi (ek string) lautane se code aasan rehta hai, aur program uski length `size()` ya `length()` se print karta hai.

### Output ke baare me sawaal

- Word, ek space, length. Hamesha ek line, kyunki kam se kam ek word hamesha hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
"a bb ccc dddd"   ->  dddd 4
```

**Kyun ye example?** Sabse aasan case: single spaces, aur har word pichhle se lamba. Ye jawab ko **aakhir** me rakhta hai, bina kisi space ke baad, jo us code ko pakadta hai jo word ko tabhi dekhta hai jab space milta hai.

```text
"  rain   train brain "  ->  train 5
```

**Kyun ye example?** Ek tie: `train` aur `brain` dono me 5 letters. Pehla jeetna chahiye. Isme dono kinaron par spaces bhi hain.

```text
"pen ink cap"     ->  pen 3
```

**Kyun ye example?** Har word barabar. Jawab bilkul pehla word hai, to jo code tie par baad ke words ko jagah lene deta hai wo `cap` print karega.

Haath se hum `"  rain   train brain "` chalayenge, kyunki isme tie aur extra spaces dono hain.

Kuch observations:

- Hume **har** word dekhna hai. Sabse lamba kahin bhi ho sakta hai.
- Hume sirf **ek** word yaad rakhna hai: ab tak ka best.
- Jo word **barabar lamba** hai wo best ki jagah nahi le sakta, warna aakhri wala jeetega.

### Brute force

Saare words ek list me rakho. Pehla pass: sabse badi length nikaalo. Doosra pass: us length ka pehla word print karo.

```python
words = line.split()
top = max(len(w) for w in words)
for w in words:
    if len(w) == top:
        print(w, top)
        break
```

Ye sahi hai. Par ye words par do baar chalta hai aur sabko memory me rakhta hai, jabki ek pass aur ek yaad rakha word kaafi hai.

### Optimal

Word reader se ek-ek word padho (C++ me `stringstream` par `ss >> w`, Java me `StringTokenizer`, Python me `split()`). `best` rakho, jo khaali string se shuru ho. Har word par `best` tabhi badlo jab word **strictly zyada lamba** ho.

```python
def longest_word(line):
    best = ""
    for w in line.split():
        n = len(w)
        if n > len(best):
            best = w
    return best
```

Chalo `"  rain   train brain "` par haath se chalate hain, pehle word se:

- Reader do spaces chhodta hai aur `rain` deta hai, `n = 4`. Kya `4 > 0`? Haan. `best = rain`.
- Teen spaces chhodta hai aur `train` deta hai, `n = 5`. Kya `5 > 4`? Haan. `best = train`.
- `brain` deta hai, `n = 5`. Kya `5 > 5`? **Nahi.** `best` `train` hi rehta hai.
- End ka space kuch nahi deta. Hum `train 5` print karte hain.

> **Note:** `best` ko khaali string se shuru karna isliye chalta hai kyunki har asli word me kam se kam 1 letter hai, to pehla word hamesha pehli tulna jeetta hai. Ye "best ko pehle element se shuru karo" ka string wala roop hai.

Ek galat raasta jo dekhna chahiye: kuch log line ko haath se todte hain. Wo `indexOf(' ')` se har space dhoondhte hain aur usse pehle wala tukda check karte hain. `"a bb ccc dddd"` par spaces se pehle ke tukde `a`, `bb` aur `ccc` hain, aur phir koi space nahi bachta, to `dddd` kabhi check hi nahi hota: code `ccc 3` print karta hai. **Seekh: jab line ko separators par kaatte ho, to aakhri tukde ke baad koi separator nahi hota. Word reader ye tumhare liye sambhal leta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum poori line `getline` / `readLine` se padhte hain? Haan.
- Kya tulna strict `>` hai? Haan, taaki pehla sabse lamba word bana rahe.
- Kya `best` khaali se shuru hota hai, kisi fixed word se nahi? Haan.
- Kya hum `best` ki length print karte hain, aakhri padhe word ki nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har word ki length, aur har baar jab best word badalta hai.

[[visual:longest-word-dry-run]]

### Time complexity kya hai?

Reader har character par ek baar chalta hai, aur har tulna `O(1)` hai, to time complexity `O(length of the line)` hai. Naya best word copy karne me uski length jitna kharch hai, aur ye copies bhi kul milaakar line ki length se zyada nahi hoti.

### Space complexity kya hai?

Abhi wale word aur best word ke alawa `O(1)` extra.

### Dilchasp observations

- Ye arrays wala "ab tak ka best" loop hai, numbers ki jagah words aur score ki jagah length.
- Tie ke niyam ne operator chuna: `>` pehla rakhta hai, `>=` aakhri.
- Word reader ne chupchaap spaces ki samasya hal kar di, isliye logic me spaces ka zikr hi nahi.

### Aam galtiyan

- `>=` lagana, jo sabse lambe words me aakhri print karta hai.
- Line ko haath se spaces par kaatna aur aakhri space ke baad wala tukda bhool jaana.
- C++ me `cin >> line` se padhna, jo sirf pehla word padhta hai.
- Best word ki jagah aakhri padhe word ki length print karna.

### Edge cases jo hamare tests jaanchte hain

Teen words ka tie, har word ki same length, sabse lamba word pehle ya aakhir me, spaces ke baad ek word, 10^5 letters ka ek word, 50,000 ek-letter words ki line, aur lambi lines jahan sabse lamba word bilkul aakhri hai.

### Interview follow-ups

- "Iski jagah aakhri sabse lamba word print karo." `>` ko `>=` kar do.
- "Saare sabse lambe words print karo." Do pass: sabse badi length nikaalo, phir us length ka har word print karo.

**Reflection naye idea ko purane se jodta hai: sabse lamba word purana maximum hai tie ke niyam ke saath, aur tie ka niyam bas `>` aur `>=` ke beech ka chunaav hai.**
