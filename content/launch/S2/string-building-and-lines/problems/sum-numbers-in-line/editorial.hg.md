## Samasya

**Har line me words aur poore numbers mile hain, single spaces se alag. Koi word number tabhi hai jab uska har character digit ho. Har line ke liye uske numbers ka jod print karo (64-bit). Function `lineTotal(line)` likho.**

```text
Input                                            Output
3                                                290
paid 250 for milk and 40 for room b12            69
bus 21 took 45 min and 3 stops on the 2nd day    0
no amount here
```

Line 1: `250 + 40 = 290`; `b12` room code hai, number nahi. Line 2: `21 + 45 + 3 = 69`; `2nd` number nahi hai. Line 3 me koi number nahi, to `0`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab words aur numbers mile hon, to asli sawaal hai "theek kya number ginta hai?". Yahan jawab sakht hai: har character digit.

Chalo statement ko uske **key hisson** me todte hain:

- Hum `t` padhte hain, phir **`t` poori lines**.
- Har line **single spaces se alag words** hai.
- Word **number tabhi hai jab uske saare characters digits hon**. `b12`, `2nd` aur `x9y` numbers nahi hain.
- Hum **har line ka ek jod** print karte hain. Koi number nahi matlab **`0`**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long lineTotal(const string& line) {
    // split the line into words
    // add the words that are all digits
}
```

Hume ek chhota helper bhi chahiye, `isNumber(w)`, jo ek word ke baare me ek haan/nahi sawaal ka jawab de.

### Input ke baare me sawaal

- Words kaise alag hain? **Single spaces se.** Shuru ya aakhir me koi space nahi.
- Kya line me koi number na ho, aisa ho sakta hai? **Haan**. Jod `0` hai.
- Kya number `0` ho sakta hai? **Haan**. Wo kuch nahi jodta, par number hai.
- Ek number kitna bada? **`10^12` tak.** Ye pehle se hi `int` se bada hai.
- Ek line me kitne words? **`10000` tak.** To jod `10^16` tak pahunch sakta hai.

> **Note:** Yahan do size maayne rakhte hain. Ek number padhne ke liye 64 bits chahiye (`stoll`, `Long.parseLong`), aur jod rakhne ke liye bhi 64 bits (`long long`, `long`). Sirf ek sahi karna bhi galat hai.

### Output ke baare me sawaal

- Har input line ke liye ek line, kram se.
- Sirf jod, aur koi text nahi.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
room b12 has 4 beds   ->  4
```

**Kyun ye example?** Isme ek asli number aur ek aisa word hai jiske andar digits hain. Sirf `4` ginta hai.

```text
x9y 12b 9             ->  9
```

**Kyun ye example?** Words ke shuru, beech aur aakhir me digits. Sirf aakhri word poora digits hai.

```text
fees 1000000000000 and 1000000000000 then 0 for x9y and 7  ->  2000000000007
```

**Kyun ye example?** Sabse bade numbers, ek `0`, aur `2147483647` se bahut bada jod. Ye dono 64-bit size jaanchta hai.

Kuch observations:

- Hume **poore words** dekhne hain, akele digits nahi. To pehla kadam hai **line ko todna**.
- "Kya ye word number hai?" tay karna uske characters par ek loop hai: **agar koi bhi character digit nahi, to jawab nahi**.
- Uske baad converter surakshit hai: `stoll` ko sirf digits wale words hi milte hain.

### Brute force

Line ko ek-ek character chalo. Space aane tak characters ko `word` me jama karo. Har space par (aur line ke aakhir me), jaancho ki `word` poora digits hai ya nahi; agar haan, to `value = value * 10 + digit` se uski value banao aur jodo.

Ye sahi hai, par hum haath se wahi bana rahe hain jo `stringstream`, `StringTokenizer` aur `stoll` pehle se karte hain, aur aakhri word yaad rakhna padta hai, jiske baad koi space nahi.

### Optimal

Auzaaron se todo, har word jaancho, aur badlo:

```python
def line_total(line):
    total = 0
    for w in line.split():
        if is_number(w):
            total += int(w)
    return total
```

C++ me `stringstream ss(line); while (ss >> w)` words deta hai, aur `stoll(w)` badalta hai. Java me `StringTokenizer` words deta hai, aur `Long.parseLong(w)` badalta hai.

Chalo `paid 250 for milk and 40 for room b12` par haath se chalate hain, pehle word se shuru karke:

- `paid`: letters hain, chhodo. `total = 0`.
- `250`: saare digits, jodo. `total = 250`.
- `for`, `milk`, `and`: chhodo.
- `40`: saare digits, jodo. `total = 290`.
- `for`, `room`: chhodo.
- `b12`: `b` digit nahi, chhodo. `total = 290`.

Jawab `290` hai.

> **Note:** C++ me input `t` se apni alag line par shuru hota hai. `cin >> t` ke baad, pehli asli line padhne se pehle ek `getline` se us line ka baaki hissa kha lo, warna pehli line khaali milegi.

Ek galat raasta jo dekhna chahiye: learner words ki jagah digits dhoondhta hai. Wo line scan karta hai aur digits ki har run jod deta hai. `room b12 has 4 beds` par ye `12 + 4 = 16` jodta hai. **Seekh: pehle tay karo ki unit kya hai (yahan poora word), phir unit jaancho. Unit ke tukde dekhne se kisi aur sawaal ka jawab milta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `total` `long long` / `long` hai? Haan.
- Kya `stoll` / `Long.parseLong` se badla, `int` wale nahi? Haan.
- Kya `isNumber` `b12`, `12b` aur `x9y` ko nahi kehta hai? Haan, har ek me letter hai.
- Kya C++ ne pehli line ka aakhri hissa khaya? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye tay karne me tha ki number kya ginta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har juda hua number aur har line ka jod.

[[visual:sum-numbers-dry-run]]

### Time complexity kya hai?

Input ka har character kuch hi baar dekha jaata hai (todna, jaanchna, badalna), to time complexity `O(total input length)` hai.

### Space complexity kya hai?

Line aur uske current word ke liye `O(ek line ki lambai)`, aur output.

### Dilchasp observations

- Pehle jaancho, phir badlo. Converter ko `b12` jaisa word kabhi nahi milta, to wo kabhi error throw nahi karta.
- `isNumber` "har element jaancho" wala loop hai: pehle galat character par false lautao, true sirf tab jab sab paas hon.
- Yahi todo-aur-jaancho pattern line ki kai samasyaon me chalta hai: number wale words gino, sabse bada number dhoondho, wagairah.

### Aam galtiyan

- `b12` jaise words ke andar ke digits jodna.
- Jod ko `int` me rakhna.
- `Integer.parseInt` ya `stoi` se badalna, jo `10^12` par fail hote hain.
- C++ me pehli line ka aakhri hissa khana bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Bina numbers wali lines, sirf `0` wali lines, shuru, beech aur aakhir me digits wale words, `10^12` ke numbers, 10000 words ki lines, aur 32 bits se bahut bade jod.

### Interview follow-ups

- "Agar `-40` jaise negative numbers aa sakte hon to?" Number ke shuru me ek `-` allow karo, jiske baad kam se kam ek digit ho.
- "Numbers bhi print karo, `+` se jodkar." Jodte waqt unhe jama karo, aur aakhir me separator ke saath jodo.

**Reflection naye idea ko purane se jodta hai: `isNumber` wahi "har character paas ho" wala loop hai jo humne characters chapter me digit words jaanchne ke liye likha tha, ab converter ki raksha ke liye.**
