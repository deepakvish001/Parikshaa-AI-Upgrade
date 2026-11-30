## Samasya

**`n` bulb band se shuru hote hain. `m` dabaav me se har ek bulb `l` se `r` tak har bulb palat deta hai (band jal jaata hai, jalta band ho jaata hai). Aakhir me kitne bulb jal rahe hain, print karo.**

```
Input:
7 3
2 5
4 7
1 6

Output:
4
```

Bulb 1 se 7 ko kramshah 1, 2, 2, 3, 3, 2 aur 1 dabaav dhakte hain. Jo bulb odd baar palta wo jalta rehta hai, to bulb 1, 4, 5 aur 7 jal rahe hain. Ye 4 bulb hain.

## Samasya samjho

Turant code par mat koodo. Pehle samjho ki kai dabaavon me "palatna" kya karta hai.

Dabaav ek **range update** hai, pichhle problems ki booking ya raise jaisa. Par ye "`x` jodo" nahi hai. Ye "palto" hai. To pehla kaam hai "palto" ko kisi aisi cheez me badalna jise gin sakein.

1 bulb lo aur uske peechhe chalo. Wo band se shuru hota hai. Use dhakne wala pehla dabaav use jala deta hai. Doosra band kar deta hai. Teesra phir jala deta hai. To `k` dabaavon ke baad wo **jalta hai jab `k` odd ho** aur **band hai jab `k` even ho**. Dabaavon ka kram maayne nahi rakhta, aur jo dabaav use nahi dhakte wo bhi nahi. Sirf bulb ko dhakne wale dabaavon ki **ginti** uski aakhri haalat tay karti hai.

Yahi asli kadam hai. "Bulb `l..r` palto" ban jaata hai "**bulb `l..r` ki dabaav-ginti me 1 jodo**", aur aakhir me hum har ginti ki **parity** dekhte hain, odd ya even. Range me 1 jodna theek wahi hai jo difference array accha karta hai.

Wo details jo output tay karti hain:

- **Har bulb band se shuru hota hai.** Jise koi dabaav nahi dhakta wo band rehta hai.
- **Dono sire shaamil hain.** Dabaav `2 5` bulb 2, 3, 4 aur 5 palat-ta hai.
- **Hum 1 number print karte hain:** kitne bulb jal rahe hain. Kaunse, ye nahi.
- **Jawab 0 ho sakta hai,** jaise jab same range 2 baar dabaai jaaye.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, m -> for every press (l, r): +1 to the count of bulbs l..r -> for every bulb: on if its count is odd -> print how many are on
```

> **Note:** Jab operation "flip", "toggle" ya "switch" ho, to pehle poochho: kya aakhri haalat sirf is par nirbhar hai ki wo kitni baar hua? Agar haan, to ginti karo, aur parity use karo. Mushkil dikhne wala state problem ek ginti ka problem ban jaata hai.

### Input ke baare me sawaal

- Kitne bulb? **1 se 10^6 tak.** Ye bada array hai, par 10^6 boxes ka `int` array sirf 4 MB hai.
- Kitne dabaav? **1 se 10^5 tak.**
- Kya dabaav 1 bulb dhak sakta hai? **Haan,** jab `l = r`.
- Kya dabaav aakhri bulb par khatam ho sakta hai? **Haan,** `r = n` allowed hai. Ye hamare array ka size tay karta hai.
- Kya same range ek se zyada baar aa sakti hai? **Haan.** Tab wo dabaav jodon me kat jaate hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Zyada se zyada `n`,** jab har bulb jalta rahe.
- Kya 0 ho sakta hai? **Haan.**
- Dabaav-ginti kitni badi ho sakti hai? **Zyada se zyada `m = 10^5`.** Ye aaraam se `int` me aati hai; yahan overflow ki chinta nahi.

Chhote sawaal, par har ek code badalta hai: array ka size, range ke sire par `+1`, aur parity ka test.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7`, dabaav `2 5`, `4 7`, `1 6` → `4`.

**Kyun ye example?** Dabaav alag-alag tarah overlap karte hain: bulb 4 aur 5 saare 3 dabaavon ke neeche hain, bulb 2, 3 aur 6 2 ke neeche, aur bulb 1 aur 7 1 ke neeche. To odd aur even dono ginti dikhti hain, aur ek dabaav jo aakhri bulb par khatam hota hai.

**Example 2:** `n = 5`, dabaav `1 3`, `1 3` → `0`.

**Kyun ye example?** Same range 2 baar. Bulb 1 se 3 jalte hain aur phir band. Jo hal dabaav ko "jalao" maanta hai wo yahan 3 kehta hai. Sahi jawab 0 hai.

**Example 3:** `n = 6`, dabaav `1 3`, `4 6` → `6`.

**Kyun ye example?** Doosri range pehli ke khatam hote hi shuru hoti hai. Har bulb theek ek baar palta. Agar hal range ka "ant" `r + 1` ki jagah `r` par rakhe, to bulb 3 aur 6 kho jaate hain.

Chalo Example 1 par bulb 1 se shuru karke haath se palat-te hain:

- Shuru: `0 0 0 0 0 0 0` (0 band, 1 jalta).
- Dabaav `2 5`: bulb 2 se 5 palto → `0 1 1 1 1 0 0`.
- Dabaav `4 7`: bulb 4 se 7 palto → `0 1 1 0 0 1 1`.
- Dabaav `1 6`: bulb 1 se 6 palto → `1 0 0 1 1 0 1`.

Bulb 1, 4, 5 aur 7 jal rahe hain: 4 bulb. Yahi shabdon me brute force hai: har bulb ki haalat rakho, aur har dabaav ka har bulb palto.

Ab usi example par ginti wale tareeke se karte hain. Har bulb par dabaav gino:

- Bulb 1: sirf dabaav `1 6` → 1, odd, **jalta**.
- Bulb 2: `2 5` aur `1 6` → 2, even, band.
- Bulb 3: `2 5` aur `1 6` → 2, even, band.
- Bulb 4: saare 3 → 3, odd, **jalta**.
- Bulb 5: saare 3 → 3, odd, **jalta**.
- Bulb 6: `4 7` aur `1 6` → 2, even, band.
- Bulb 7: sirf `4 7` → 1, odd, **jalta**.

Wahi 4 bulb. Badhiya: parity wala idea seedhe palatne se mel khaata hai.

Observations:

- **Sirf bulb par dabaavon ki ginti maayne rakhti hai,** aur sirf ye ki wo odd hai ya nahi.
- **Ginti ranges par +1 ka jod hai,** jo ek range update hai.
- **Ek range ginti ko sirf 2 kinaaron par badalti hai:** `l` par +1, aur `r + 1` par 1 waapas kam.
- **Hume sirf aakhri haalat chahiye,** to dabaavon ke baad saare bulbs par 1 pass kaafi hai.

### Brute force

Seedha tareeka har bulb palat-ta hai.

```
bulb = [0] * (n + 1)
for each press (l, r):
    for i = l to r:
        bulb[i] = 1 - bulb[i]
print the number of i with bulb[i] = 1
```

Ye saaf taur par sahi hai; ye theek wahi karta hai jo bachche karte hain.

Kitna slow hai? Ek dabaav `r - l + 1` palat leta hai, `n = 10^6` tak. `m = 10^5` dabaavon ke saath ye `10^11` palat tak hai. `10^9` simple steps per second par bhi ye lagbhag 100 second hai. Hamare sabse bade tests me 10^5 dabaav hain jo har ek lagbhag poori wall dhakta hai, to bulb-bulb palatna sach me time se bahar jaata hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Yahan slow loop itna slow hai ki koi jugaad nahi bachaata. Agar compiler ek instruction me 8 bulb palte, tab bhi `10^11 / 8` `10^10` kadam se zyada hai. Jab ginti limit se 100 guna upar ho, to sirf behtar idea madad karta hai.

### Optimal

Hum har dabaav ko "bulb `l..r` ki ginti me +1" me badalte hain aur gintiyon ke liye **difference array** use karte hain. `n + 2` zeros ka `d` rakho. Dabaav `(l, r)` ke liye:

```
d[l]     += 1     // from bulb l on, 1 more press covers the bulb
d[r + 1] -= 1     // from bulb r + 1 on, this press no longer covers it
```

Phir bulb `i` ki ginti running total `run = d[1] + ... + d[i]` hai. Bulb jalta hai jab `run % 2 == 1`. Hum jawab me `run % 2` jodte hain: jalte bulb ke liye 1 judta hai aur band ke liye 0.

`r + 1` kyun? Bulb `r` abhi range ke andar hai. Uske bahar pehla bulb `r + 1` hai. Aur `n + 2` boxes kyun? `r = n` wala dabaav `d[n + 1]` likhta hai, to boxes `d[0]` se `d[n + 1]` tak maujood hone chahiye. Hum `d[n + 1]` kabhi padhte nahi, par use likh paana zaroori hai.

Chalo Example 1 chalaate hain. `n = 7`, to `d[0..8]`, saare 0.

- Dabaav `2 5`: `d[2] += 1`, `d[6] -= 1`. `d = 0 0 1 0 0 0 -1 0 0`.
- Dabaav `4 7`: `d[4] += 1`, `d[8] -= 1`. `d = 0 0 1 0 1 0 -1 0 -1`.
- Dabaav `1 6`: `d[1] += 1`, `d[7] -= 1`. `d = 0 1 1 0 1 0 -1 -1 -1`.

Doosre dabaav ne `d[8]` likha, aakhri bulb ke paar wala box. Ab pass:

- Bulb 1: `run = 1`, odd → jalta. Ab tak jalte: 1.
- Bulb 2: `run = 1 + 1 = 2`, even → band. Abhi bhi 1.
- Bulb 3: `run = 2 + 0 = 2`, even → band. Abhi bhi 1.
- Bulb 4: `run = 2 + 1 = 3`, odd → jalta. Ab 2.
- Bulb 5: `run = 3 + 0 = 3`, odd → jalta. Ab 3.
- Bulb 6: `run = 3 + (-1) = 2`, even → band. Abhi bhi 3.
- Bulb 7: `run = 2 + (-1) = 1`, odd → jalta. Ab 4.

Hum `4` print karte hain. Gintiyan `1 2 2 3 3 2 1` wahi hain jo haath se aayin.

**Ye sahi kyun hai?** Bulb `i` par running total har us dabaav ka `+1` jodta hai jiska `l ≤ i`, aur har us dabaav ka `-1` jiska `r + 1 ≤ i`. Jis dabaav ka `r < i` hai wo dono deta hai, aur wo kat jaate hain. To `run` theek un dabaavon ki ginti hai jinke liye `l ≤ i ≤ r`, yaani jinhone bulb `i` palta. Bulb band se shuru hua tha, to wo theek tab jalta hai jab wo ginti odd ho, aur pass theek unhi bulbs ko ginta hai.

Ek doosra, saaf tareeka bhi hai jo gintiyan chhod deta hai: **XOR**. Palatna 1 ke saath XOR hai, aur do palat kat jaate hain, bilkul `+1` aur `-1` ki tarah. To `d[l] ^= 1` aur `d[r + 1] ^= 1` karo, aur running XOR rakho: `run ^= d[i]`. Phir `run` khud jalte bulb ke liye 1 aur band ke liye 0 hai. Ye same jawab deta hai, aur `run` kabhi 1 se bada nahi hota. Dono versions theek hain; ginti wala version pichhle problems ke kareeb hai, isliye hamare references wahi use karte hain.

Ab lalchaane wale galat raaste.

Pehla hai "dabaav" ko "jalao" padhna. Tab bulb jalta hai jab **koi bhi** dabaav use dhake, to code `run > 0` wale bulb ginta hai. Example 1 par ye 7 deta hai, har bulb. **Lekin ye galat jawab hai!** Example 2 par ye 3 kehta hai, jabki doosre dabaav ne un bulbs ko phir band kar diya. Seekh: operation ko shabd-shabd padho. "Palto" "set karo" nahi hai. Doosri baar wo haalat **waapas** badal deta hai.

Doosra hai XOR version me range ka ant: `d[r + 1] ^= 1` ki jagah `d[r] ^= 1`. Ye saaf dikhta hai, range ke dono sire, `l` aur `r`. Example 3 par dabaav `1 3` `d[1]` aur `d[3]` palat-ta hai, to running XOR bulb 4 ki jagah bulb 3 par band ho jaata hai, aur bulb 3 kho jaata hai; bulb 6 ke saath bhi yahi. Ye 6 ki jagah 4 print karta hai. Seekh wahi hai jo `+1`/`-1` ke saath: doosra write range ke **bahar wale pehle bulb** par jaata hai.

Teesra hai negative numbers ke liye parity test. Hamara `run` kabhi negative nahi, kyunki wo ginti hai. Par agar kabhi ginti wala version use karo jahan values negative ho sakti hain, to yaad rakho ki C++ aur Java me `-3 % 2` `-1` hai, 1 nahi. Tab `run % 2 == 1` wala test use chook jaayega. Aam taur par `run % 2 != 0`, ya `run & 1`, zyada surakshit hai. Yahan hamesha `run ≥ 0`, to `run % 2` 0 ya 1 hai.

> **Note:** Toggles ke liye XOR natural difference array hai: `d[l] ^= 1`, `d[r + 1] ^= 1`, phir running XOR. Ye isliye kaam karta hai kyunki do baar palatna na palatne jaisa hai, bilkul jaise jod me `+x` aur `-x` kat jaate hain.

**C++: `n + 2` boxes ka ginti wala difference array, phir parity.**

```cpp
vector<int> d(n + 2, 0);
for (int j = 0; j < m; j++) {
    int l, r;
    cin >> l >> r;
    d[l] += 1;
    d[r + 1] -= 1;
}
int on = 0, run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    on += run % 2;
}
cout << on << "\n";
```

Gintiyan zyada se zyada 10^5 aur jawab zyada se zyada 10^6 rehta hai, to har jagah `int` kaafi hai.

**Java: wahi `int[]` ke saath.**

```java
int[] d = new int[n + 2];
for (int j = 0; j < m; j++) {
    int l = in.nextInt(), r = in.nextInt();
    d[l] += 1;
    d[r + 1] -= 1;
}
int on = 0, run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    on += run % 2;
}
System.out.println(on);
```

Java me naya `int[]` 0 se bhara hota hai. `In` reader se 2 · 10^5 numbers padhna tez hai; `Scanner` slow hoga.

## Code likho

Agar walk-through saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya dabaav "ginti me +1" hai, aur "jalta" odd ginti se tay hota hai?
- Kya `d` me `n + 2` boxes hain, taaki `d[n + 1]` maujood ho?
- Kya `+1` `d[l]` par aur `-1` `d[r + 1]` par hai?
- Kya pass bulb 1 se bulb `n` tak chalta hai, aur `run % 2` jodta hai (ya `run` odd test karta hai)?
- Kya ek hi number print hota hai, 0 hone par bhi?

[[code-tabs]]

Saare 5 programs har dabaav par 2 writes karte hain, phir bulbs par 1 pass jo `d` ka running total rakhta hai aur har odd total par 1 jodta hai. Array me 10^6 + 2 boxes hain; C me ye `static` array hai, to stack par nahi baithta, aur JavaScript me `Int32Array` hai, jo tez hai aur 0 se bhara shuru hota hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise 3 dabaav 6 writes bante hain, aur writes 7 palat-gintiyan.

[[visual:lights-dry-run]]

Dabaavon ke baad `d` hai `0 1 1 0 1 0 -1 -1 -1`. Running total ise bulb 1 se chalta hai: 1, 2, 2, 3, 3, 2, 1. Odd wale bulb 1, 4, 5 aur 7 hain, to jawab 4 hai.

**Time complexity:** O(n + m). Har dabaav 2 writes leta hai, aur pass `n` kadam. Limits par ye lagbhag `1.2 · 10^6` kadam hain, bulb-bulb palatne ke `10^11` ke muqaable.

**Space complexity:** O(n) `d` ke liye, 10^6 `int`s ke liye lagbhag 4 MB.

Dilchasp observations:

- **Toggle bhes badla hua counter hai.** Aakhri haalat ginti ki parity hai.
- **Jod ki parity parities ka XOR hai,** isliye XOR difference array bhi chalta hai.
- **Range ko 2 baar dabaana na dabaane jaisa hai.** Barabar dabaavon ke jode kat jaate hain.
- **`d` ka size sabse bade write se tay hota hai,** `r + 1 = n + 1`.
- **Jawab ko sirf ginti chahiye,** to hum bulbs ki haalat kabhi store nahi karte, sirf running total.

Humne kaise test kiya:

- Brute force, bulb-bulb palatkar, har chhota test check karta hai.
- Jin tests me har range 2 baar dabaai jaaye (jawab 0), aur ek doosre ke andar ranges, wo "palto" ki jagah "jalao" ko pakadte hain.
- Sire se sira milaane wali ranges, 1 bulb share karne wali ranges, aur bulb `n` par khatam hone wali ranges `d[r + 1]` ki jagah `d[r]` ko pakadti hain.
- Jin tests me saare dabaav poori wall dhakte hain, wo odd ginti (saare 10^6 jalte) aur even ginti (saare band) dono check karte hain.
- 10^5 dabaav jo har ek lagbhag saare 10^6 bulb dhakein, bulb-bulb palatne se karib 10^11 palat karwaate hain.

Aam galtiyan:

- Wo bulb ginna jinhe koi bhi dabaav dhakta hai, jaise dabaav sirf bulb jalaata ho.
- Range ka ant `r + 1` ki jagah `r` par likhna, ginti ya XOR version me.
- `d` ka size `n + 1` rakhna aur uske aakhir ke paar likhna.
- Aisi value par `run % 2 == 1` test karna jo negative ho sakti hai.
- Bulb-bulb palatna kyunki "ye bas XORs ka loop hai".

Is chapter ke related problems: `bus-route-boarding` (wahi `+1`/`-1` writes group size ke saath, har value print karna), `salary-hike-rounds` (shuruaati values par range updates, phir maximum), aur `paint-the-fence-layers` (har position ko kitni ranges dhakti hain ye ginna, hamari dabaav-gintiyon jaisa).

Interview follow-ups:

- **Agar jalte bulbs ki positions bhi chahiye?** Usi pass me har wo `i` jama karo jiska `run` odd hai. Phir bhi O(n + m), par output 10^6 numbers lamba ho sakta hai.
- **Agar `n` 10^9 tak ho?** Sirf `2m` kinaare rakho, unhe sort karo, aur sweep karo: 2 padosi kinaaron ke beech ginti same rehti hai, to poora hissa ya to saara jalta hai ya saara band. O(m log m).
- **Agar kuch dabaav "jalao" hon aur kuch "palto"?** Ab kram maayne rakhta hai, to ginti wali trick toot jaati hai. Dabaavon ko kram se lazy segment tree ke saath chalao, course me aage.
- **Agar sawaal dabaavon ke beech aaye: "abhi kitne jal rahe hain?"** "Flip range" lazy tag wala segment tree har ek ka jawab O(log n) me deta hai.
- **Agar bulb grid me hon aur dabaav ek rectangle palte?** Is chapter ka 2D difference array XOR ke saath use karo: har rectangle par 4 kone ke writes, phir 2D running XOR.

**Revision card:** bulb tabhi jalta hai jab use odd baar dhaka gaya ho; `n + 2` boxes ke saath `d[l] += 1`, `d[r + 1] -= 1`; running total; `run % 2` gino; ya XOR `d[l] ^= 1`, `d[r + 1] ^= 1`; O(n + m).

**Jab operation sirf palat-ta hai, to gino ki wo kitni baar hua aur parity rakho: tab toggle bas ek aur range update hai.**
