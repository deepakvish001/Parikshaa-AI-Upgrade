## Samasya

**Ek paudha aaj `a` cm lamba hai, aur uski lambai har saal double hoti hai. Har sawaal ke liye sabse kam saal `k` print karo jiske baad paudha kam se kam `b` cm lamba ho, yani sabse chhota k ≥ 0 jiske liye a · 2^k ≥ b.**

```
Input:
4
3 20
5 5
10 4
1 64

Output:
3
0
0
6
```

3 cm ka paudha 3 → 6 → 12 → 24 badhta hai. 2 saal baad wo 12 cm hai, abhi bhi 20 se kam. 3 saal baad wo 24 cm hai, to jawab 3 hai. 5 cm ka paudha pehle se 5 cm hai, to use 0 saal chahiye. 10 cm ka paudha pehle se 4 cm se lamba hai: phir 0 saal. 1 cm ke paudhe ko 6 saal chahiye, kyunki 2^6 = 64 theek target hai.

## Samasya samjho

Turant hal par mat koodo. Pehle samasya dheere padho aur sawaal poochho. Samasya chhoti hai, par iska har shabd matter karta hai.

> **Note:** Interview me rukne ka niyam do baar padho. "Kam se kam `b`" aur "`b` se zyada" theek tab alag jawab dete hain jab paudha `b` par aakar ruke.

Statement ko tod kar dekho:

- **Aaj lambai `a`.** Saal 0 aaj hai. Agar a pehle se kam se kam b hai, to kuch badhna nahi hai aur jawab 0 hai.
- **Har saal double.** k saal baad lambai a · 2^k hai.
- **Kam se kam `b`.** Jaise hi lambai b ke barabar ya usse upar ho, hum ruk jaate hain.
- **Sabse chhota `k`.** Ek baar lambai b tak pahunch gayi to wo b se upar hi rehti hai, kyunki wo sirf badhti hai. To pehla saal jo chale, wahi jawab hai.

Hal pata nahi, par dhaancha pata hai:

```
years_needed(a, b) -> smallest k >= 0 with a * 2^k >= b
```

### Input ke sawaal

- Kitne sawaal? **1 se 10^5 tak.**
- `a` aur `b` kitne bade? **1 se 10^18 tak.** Ye 32-bit `int` (lagbhag 2.1 · 10^9) se upar hai, par signed 64-bit ki seema, lagbhag 9.2 · 10^18, se neeche. To C++ me `long long` aur Java me `long` chahiye.
- Kya `a` bada ho sakta hai `b` se? **Haan.** Tab jawab 0 hai.
- Kya `a` aur `b` barabar ho sakte hain? **Haan.** Tab bhi jawab 0 hai, kyunki "kam se kam" me "barabar" shaamil hai.
- Kya `a` 0 ho sakta hai? **Nahi.** Wo kam se kam 1 hai, isliye lambai sach me badhti hai aur hum hamesha `b` tak pahunchte hain.

### Output ke sawaal

- Jawab kitna bada ho sakta hai? Sabse bura case sabse chhota paudha aur sabse uncha target hai: a = 1 aur b = 10^18. Hum jaante hain 2^10 = 1024 ≈ 10^3, to 2^60 ≈ 10^18. Aur theek se, 2^59 = 576460752303423488 10^18 se neeche hai, aur 2^60 = 1152921504606846976 usse upar. **To jawab zyada se zyada 60 hai.**
- Kya jawab kabhi "namumkin" hota hai? **Nahi.** Kyunki a ≥ 1, lambai double hoti rehti hai aur kisi bhi `b` ke paar chali jaati hai.

Kuch nishaan yaad rakhna kaam aata hai. Har ek 2^10 ≈ 10^3 se aata hai:

```
2^10 = 1024                  about 10^3
2^20 = 1048576               about 10^6
2^30 = 1073741824            about 10^9
2^40 = 1099511627776         about 10^12
2^50 = 1125899906842624      about 10^15
2^60 = 1152921504606846976   about 10^18
```

Jawab chhota hai, par andar ke numbers bahut bade. Dono baatein yaad rakho.

## Hal tak pahuncho

Chalo kuch sawaal haath se karte hain.

**Example 1:** `a = 3, b = 20` → 3, 6, 12, 24 → 3 saal.

**Kyun ye example?** Ye normal case hai. Target `a` guna koi power of two nahi hai, isliye lambai uske upar se koodti hai.

**Example 2:** `a = 5, b = 5` → 0 saal.

**Kyun ye example?** Paudha theek target par shuru hota hai. Jo program hamesha kam se kam ek baar badhaye, wo yahan 1 print karta hai.

**Example 3:** `a = 10, b = 4` → 0 saal.

**Kyun ye example?** Paudha pehle se target se lamba hai. Loop bilkul nahi chalna chahiye.

**Example 4:** `a = 1, b = 64` → 1, 2, 4, 8, 16, 32, 64 → 6 saal.

**Kyun ye example?** Lambai theek `b` par aakar rukti hai. Yahin "kam se kam" aur "se zyada" alag jawab dete hain: 6 ya 7.

**Example 5:** `a = 1, b = 576460752303423489` → 60 saal.

**Kyun ye example?** Yahan b = 2^59 + 1. 59 saal baad lambai 2^59 hai, jo target se theek 1 kam hai. To ek saal aur chahiye. Jo tareeka numbers ko round karta hai, wo yahan galat hota hai, jaisa hum dekhenge.

Chalo Example 1 ko dheere, saal dar saal chalate hain:

- Saal 0: lambai = 3. Kya 3 ≥ 20? Nahi.
- Saal 1: lambai = 6. Kya 6 ≥ 20? Nahi.
- Saal 2: lambai = 12. Kya 12 ≥ 20? Nahi.
- Saal 3: lambai = 24. Kya 24 ≥ 20? Haan. Jawab 3.

Ab Example 4 chalao, jahan lambai target par aakar rukti hai:

- Saal 0: lambai = 1. Kya 1 ≥ 64? Nahi.
- Saal 1 se 5: lambai = 2, 4, 8, 16, 32. Sab 64 se neeche.
- Saal 6: lambai = 64. Kya 64 ≥ 64? Haan. Jawab 6.

Test "≥" ne 64 par hi haan kaha. Test "se bada" nahi kehta aur saal 7 me 128 tak chala jaata.

Observations:

- Hum sirf abhi ki lambai ko `b` se compare karte hain. Aur kuch nahi chahiye.
- Har saal lambai double hoti hai, isliye saalon ki ginti lagbhag log2(b / a) hai. 1 cm se 10^18 cm tak sirf 60 saal lagte hain.
- Ise us paudhe se milao jo har saal 1 cm badhta hai. Use b − a saal lagte, jo lagbhag 10^18 ho sakte hain. Doubling ek bahut badi ginti ko bahut chhota bana deti hai. Is chapter ki asli seekh yahi hai: **baar-baar double karne se koi bhi 64-bit number zyada se zyada lagbhag 60 kadam me aa jaata hai.**

### Brute force

Sabse seedha idea hai k = 0, 1, 2, … baari-baari try karna. Har k ke liye a · 2^k shuru se nikalo aur jaancho:

```
for each question (a, b):
    k = 0
    while a * 2^k < b:
        k = k + 1
    print k
```

Isme kitna kaam hai? Try karne ke liye zyada se zyada 61 values of k hain. 2^k ko shuru se banane me k guna tak lagte hain, to ek sawaal me zyada se zyada lagbhag 60 · 60 / 2 = 1800 guna. 10^5 sawaalon ke liye ye lagbhag 1.8 · 10^8 kadam. C++ me pass ho jaayega, par ye ek hi kaam baar-baar karta hai: 2^k har baar shunya se banta hai, jabki abhi-abhi humare paas 2^(k − 1) tha.

C++ aur Java me ek chhupa khatra bhi hai. Agar tum a · 2^k ko `a * (1LL << k)` se nikalo aur aage badhte raho, to rukne se pehle 9.2 · 10^18 se upar ki value nikal sakti hai. Jaise a = 10^18 aur k = 4 se 1.6 · 10^19 aata hai, jo overflow hai. Agar tum pehle k par ruk jao jahan a · 2^k ≥ b, to itna aage kabhi nahi jaate. Par code dhyan se likhna padta hai.

Python me overflow nahi hota, isliye wahan brute force simple aur safe hai. Isse hum chhote tests par tez hal jaanchte hain.

### Optimal

Har saal lambai dobara mat banao. Use rakho, aur double karo:

```
for each question (a, b):
    k = 0
    while a < b:
        a = a * 2
        k = k + 1
    print k
```

Har saal 1 guna aur 1 comparison lagta hai. Ek sawaal zyada se zyada 60 round leta hai, to 10^5 sawaal zyada se zyada 6 · 10^6 round. Ye bahut kam hai.

**Ye sahi kyun hai?** Loop j baar chalne ke baad `a` me shuruaati lambai guna 2^j hai, aur `k` j ke barabar hai. Loop pehli baar tab rukta hai jab `a` kam se kam `b` ho. To `k` pehla j hai jiske liye lambai · 2^j ≥ b, jo hume chahiye. Agar lambai b ya usse upar se shuru ho, to loop kabhi nahi chalta aur k = 0.

**Zyada se zyada kitne round?** Har round `a` ko double karta hai, aur `a` 1 ya usse zyada se shuru hota hai. To 60 round ke baad a ≥ 2^60 > 10^18 ≥ b, aur loop tab tak ruk chuka hoga. Ye seema na sawaalon ki ginti par nirbhar hai na is par ki `a` aur `b` kitne door hain.

**Kya `a * 2` overflow ho sakta hai?** Hum sirf tab double karte hain jab a < b. Kyunki b ≤ 10^18, us waqt a < 10^18, to 2a < 2 · 10^18. Ye 64-bit ki seema, lagbhag 9.2 · 10^18, se bahut neeche hai. To loop `long long` aur `long` me bina kisi extra check ke safe hai. Dhyan do ki ye sirf isliye chalta hai kyunki hum double karne se pehle `a < b` jaanchte hain. Test aur doubling ka kram matter karta hai.

Ab pehla lalchane wala galat raasta. Jawab hai "a se b tak kitni baar double", jo logarithm jaisa lagta hai. To ek line me kyun na nikaal lein?

```
k = ceil(log2((double)b / a))
```

**Lekin ye galat jawab deta hai!** `double` ek number ke sirf 53 bits rakhta hai, lagbhag 16 exact digit. Hamare numbers me 19 digit tak hain. Example 5 lo: b = 576460752303423489 = 2^59 + 1. b ke sabse paas ka `double` theek 2^59 hai, kyunki "+ 1" itna chhota hai ki 53 bits use rakh nahi paate. To program ko b / a = 2^59 dikhta hai, log2 theek 59 deta hai, aur ceil 59. Sahi jawab 60 hai.

Bade `a` ke saath bhi yahi hota hai. a = 3 aur b = 3 · 2^50 + 1 = 3377699720527873 lo. Ratio b / a 2^50 se zara sa upar hai. Bhaag aur logarithm jab apne result round karte hain to ye antar kho jaata hai, aur program 51 ki jagah 50 print karta hai. Aur jab inputs exact fit hon tab bhi, `log2` khud kisi whole number se zara neeche ki value ko us whole number tak round kar sakta hai.

Java me ye aur bura hai. Usme `log2` nahi hai, to log `Math.log(x) / Math.log(2)` likhte hain. Ye 2 rounding aur ek bhaag hai. x = 2^29 = 536870912 ke liye ye 29.000000000000004 deta hai, 29 nahi. Phir `Math.ceil` 30 deta hai, par sahi jawab 29 hai. Har extra floating kadam whole number ki galat taraf girne ka ek aur mauka hai.

> **Note:** Floating point andaaze ke liye theek hai, jaise "lagbhag 60 doubling". Boundary ke paas exact jawab ke liye theek nahi. Jab jawab exact chahiye, whole numbers ke saath raho.

Doosra lalchane wala galat raasta rukne ka test hai. `while (a <= b)` likhna aasan hai, ye soch kar ki "b ke paar jaane tak badhte raho". Ye tabhi rukta hai jab a b se sach me upar ho. Jab lambai theek b par aaye, to ye ek baar aur double karta hai:

- Example 2, a = 5, b = 5: ye 10 tak double karta hai aur 0 ki jagah 1 print karta hai.
- Example 4, a = 1, b = 64: ye 128 tak jaata hai aur 6 ki jagah 7 print karta hai.

Baaki har input par ye sahi jawab deta hai. Isi liye ye bug itna achha chhupta hai: random tests shayad hi kabhi theek b par aate hain. Hamare tests me jaan-boojh kar b = a · 2^k wale bahut saare sawaal hain.

Teesra idea hai paudhe ko badhane ki jagah target ko chhota karna: `b` ko tab tak aadha karo jab tak wo zyada se zyada `a` na ho, aur aadha karna gino. Floor division ke saath ye bhi galat hai. a = 3 aur b = 7 lo. Aadha karna 7 → 3 jaata hai aur 1 kadam baad rukta hai. Par 3 · 2 = 6 abhi bhi 7 se neeche hai. Asli jawab 2 hai. Floor division ne remainder 1 phenk diya, aur wahi remainder target ko door bana raha tha. Ilaaj hai upar ki taraf round karna: k ≥ 1 ho to a · 2^k ≥ b wahi hai jo a · 2^(k − 1) ≥ ⌈b / 2⌉. To `(b + 1) / 2` se aadha karne par sahi jawab aata hai. a = 3, b = 7 par jaancho: ⌈7 / 2⌉ = 4, abhi bhi 3 se upar, to 1 kadam. Phir ⌈4 / 2⌉ = 2, ab zyada se zyada 3, to 2 kadam. Jawab 2, jo sahi hai. `a` ko double karne me aisi koi saavdhani nahi chahiye, isi liye reference double karta hai.

**Bit-length wala tareeka.** Ek exact ek-kadam wala tareeka bhi hai jo sirf whole numbers use karta hai. Pehle, a · 2^k ≥ b ka matlab 2^k ≥ b / a. Kyunki 2^k whole number hai, ye wahi hai jo 2^k ≥ c, jahan c = ⌈b / a⌉ = (b + a − 1) / a integer division me. Ab, sabse chhota k jiske liye 2^k ≥ c, wo c − 1 ke bits ki ginti hai. Jaise:

```
c = 1  ->  c - 1 = 0    = 0b0     ->  0 bits  ->  k = 0
c = 2  ->  c - 1 = 1    = 0b1     ->  1 bit   ->  k = 1
c = 7  ->  c - 1 = 6    = 0b110   ->  3 bits  ->  k = 3
c = 8  ->  c - 1 = 7    = 0b111   ->  3 bits  ->  k = 3
c = 9  ->  c - 1 = 8    = 0b1000  ->  4 bits  ->  k = 4
```

Example 1 ke liye c = ⌈20 / 3⌉ = 7, to k = 3. Milta hai. Python me ye `(c - 1).bit_length()` hai. C++ me `c == 1 ? 0 : 64 - __builtin_clzll(c - 1)`, ya `__lg(c - 1) + 1`. Java me `64 - Long.numberOfLeadingZeros(c - 1)`. Ye O(1) aur exact hain. Dhyan do ki b + a − 1 2 · 10^18 − 1 tak ja sakta hai, jo abhi bhi 64 bits me aata hai. Loop padhne me aasan aur kaafi tez hai, isliye reference loop use karta hai.

## Code likho

Agar examples aur loop saaf hain, to code chhota hai. Pehle sanity checks:

- Kya loop ka test **`a < b`** hai, `a <= b` nahi? (Examples 2 aur 4.)
- Kya loop **k = 0** se shuru hota hai, taaki a ≥ b par 0 print ho?
- Kya `a` aur `b` **64-bit** hain (`long long`, `long`)? JavaScript me kya wo `BigInt` hain? 10^18 2^53 se bahut upar hai.
- Kya kahin bhi **floating point nahi** hai?
- Kya input tez aur exact padha ja raha hai? Java me `StreamTokenizer` numbers ko `double` ki tarah padhta hai, jo 10^18 + 1 ko kisi aur number me badal dega. Reference digits haath se padhta hai. C++ me `ios::sync_with_stdio(false)` kaafi hai.

[[code-tabs]]

C++ aur Java code line by line same hai, C++ me `long long` aur Java me `long`. Jawab khud zyada se zyada 60 hai, isliye `int` me aata hai. Python me size ki chinta nahi. JavaScript `a` aur `b` ko `BigInt` ki tarah padhta hai, kyunki `Number` sirf 2^53 tak exact hai.

> **Note:** Yahan do alag size saath-saath rehte hain: jawab zyada se zyada 60, par lambai 10^18 tak. Har value ka type alag se chuno.

## Jaancho aur seekho

Chalo code ko do sawaalon, a = 3, b = 20 aur a = 6, b = 6, par chalate hain aur lambai aur saal dekhte hain.

[[visual:sapling-dry-run]]

Pehla sawaal 3 baar double hota hai: 3 → 6 → 12 → 24, aur 3 print karta hai. Doosra sawaal target par hi shuru hota hai, to loop kabhi nahi chalta aur 0 print hota hai.

**Time complexity (samay):** har sawaal O(log(b / a)), yani zyada se zyada 60 round. To kul O(60 · t), sabse bade input par lagbhag 6 · 10^6 simple kadam. Bit-length wala tareeka har sawaal O(1) hai. Jo paudha har saal fixed maatra badhe, use O(b − a) kadam lagte, 10^18 tak.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Doubling tez hai.** 1 se 10^18 sirf 60 doubling hai. Jo bhi loop 64-bit value ko double ya aadha kare, wo zyada se zyada lagbhag 64 baar chalta hai.
- **Jawab chhota, values bahut badi.** Tumhe `int` (k ke liye) aur 64-bit type (lambai ke liye) dono chahiye.
- **Exact boundaries floating point ko todti hain.** log2 formula tabhi fail hota hai jab b a · 2^k se bahut thodi doori par ho. Judge me theek aise hi tests hote hain.

Humne kaise test kiya:

- Brute force ne har chhota sawaal jaancha.
- b = a · 2^k wale sawaal `a <= b` ko pakadte hain. b = a · 2^k + 1 aur bahut bade numbers wale sawaal `log2` ko pakadte hain. Odd targets floor halving ko pakadte hain.
- Sirf random tests kyun nahi? 1 se 10^18 ke beech random `b` ke theek a · 2^k par girne ka mauka lagbhag 60 in 10^18 hai, yani kabhi nahi. Sirf random tests hamare 3 galat programs me se 2 ko pass hone dete. Har khaas value haath se ya uske liye bane generator mode se daalni padti hai.
- Sabse bada jawab, 60, a = 1 aur 10^18 ke paas wale b se test hota hai, aur jawab 0 a = b aur a > b se.

Aam galtiyan:

- `double` ke saath `log2`, ya `double` ke saath `pow(2, k)`.
- Loop me `a <= b` likhna.
- `b` ko floor division se aadha karna.
- 10^18 ko `int` me padhna, ya Java me `double` me.

Is chapter ke related sawaal: `halving-steps` (doubling ki jagah aadha karna ginna) aur `knockout-rounds` (kuch kitni baar double ya aadha hota hai, iski ek aur ginti).

Interview follow-ups:

- **Agar paudha har saal teen guna ho?** Wahi loop `a = a * 3` ke saath chalta hai. Ab overflow check dhyan se: 3a < 3 · 10^18 abhi bhi 64 bits me aata hai, to loop safe rehta hai.
- **Agar b 10^19 tak ho sake?** Tab b signed 64-bit type me nahi aata. C++ me `unsigned long long` lo (lagbhag 1.8 · 10^19 tak), aur tab 2a usse bhi overflow ho sakta hai. Double karne ki jagah a ko upar round kiye b / 2 se compare karo: jab a ≥ ⌈b / 2⌉ ho to double karna roko, phir aakhri check karo.
- **Agar sawaal pooche ki paudha pehli baar kis saal `b` se sach me lamba hota hai?** Tab loop ka test `a <= b` ban jaata hai. Upar wala bug ek alag sawaal ka sahi code hai. Isi liye rukne ka niyam dhyan se padhna itna zaroori hai.
- **Agar paudha har saal 1 cm khota bhi ho, to lambai 2a − 1 ho jaaye?** a = 1 par wo kabhi nahi badhta, to jawab ho sakta hai na ho. Pehle "jawab nahi" wala case poochho, phir limit ke saath loop chalao.

**Revision card:** sabse chhota k jiske liye a · 2^k ≥ b: 64-bit me loop `while (a < b) { a *= 2; k++; }`; zyada se zyada 60 round; 2a < 2 · 10^18 safe hai; `double` me kabhi `ceil(log2(b / a))` nahi; bit-length tareeka: k = ⌈b / a⌉ − 1 ke bits.

**Doubling 60 kadam me 10^18 tak pahunch jaati hai. Kadam gino, numbers whole rakho, aur theek target par ruko.**
