## Samasya

**Anand ki dairy society apna ledger paise me rakhti hai. Rupees me ek amount `r` diya hai, 10^12 tak, use paise me chhapo: `r * 100`. Yahan input khud `int` ke liye bahut bada hai, isliye sabse pehla step, padhna, 64 bits me hona chahiye.**

```text
Input:  75000000000
Output: 7500000000000
```

Pichhle problems me inputs chhote the aur sirf jawab bada tha. Yahan input bhi bada hai. Type pehli line se hi maayne rakhta hai.

## Samasya samjho

Pehle bounds padho. Wahi har box ka type tay karte hain, us box ka bhi jisme aap padhte ho.

**Input.** Ek line me 1 poora number `r`, rupees me amount. Starter ne ise pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- `r` kitna chhota ho sakta hai? 1 rupee. Jawab 100 paise hai.
- `r` kitna bada ho sakta hai? 10^12 = 1000000000000. Ye 2147483647, sabse bade `int`, se bahut zyada hai. To `r` kisi bhi kaam se pehle hi `int` me fit **nahi** hota.
- Jawab kitna bada hai? 10^12 × 100 = 10^14. `long long` / `long` lagbhag 9.2·10^18 rakhta hai, isliye ye aaraam se fit hota hai.

**Output.** Ek line me paise me amount. Koi `paise` shabd nahi, koi label nahi.

**Process.** 100 se ek multiply.

> **Note:** Type ka sawaal 3 baar poochho: jo value aap **padhte** ho, **beech** ki har value, aur jo value aap **chhapte** ho. In 3 me se kisi ek me bhi bug jawab tod deta hai.

Paise kyun? Paise ke apps aksar amounts ko poore paise me rakhte hain, decimal point wale rupees me nahi. Poore numbers exact hote hain. 0.1 jaisa decimal `double` me exact nahi rakha ja sakta, isliye bahut saare jodne par value khisak sakti hai. 64-bit integer me paise rakhne par koi khisakna nahi.

## Hal tak pahuncho

Chalo kuch amounts haath se try karte hain.

**Udaharan 1:** `250` → `25000`

Kyun ye example? Ye pehla sample hai. ₹250 matlab 250 × 100 = 25000 paise. Chhota: har type ise sahi karta hai.

**Udaharan 2:** `75000000000` → `7500000000000`

Kyun ye example? Ye doosra sample hai. 75000000000 input ke roop me hi `int` ki limit ke aage hai. `int` ise padhne ke baad rakh bhi nahi sakta, isliye baad me kuch bhi jawab nahi bacha sakta.

**Udaharan 3:** `21474837` → `2147483700`

Kyun ye example? `r` `int` me fit hota hai, par `r * 100` 2147483647 se bas aage hai. Ye us program ko pakadta hai jo sahi padhta hai par 32 bits me multiply ya print karta hai.

**Udaharan 4:** `2147483648` → `214748364800`

Kyun ye example? Ye sabse bade `int` se bilkul 1 zyada hai. Ye sabse chhota input hai jo `int` me padhne wale program ko todta hai.

**Observations.**

- Jab kisi input ka bound 2·10^9 se aage ho, to padhna hi 64-bit hona chahiye.
- 100 se guna bas 2 zeros jodta hai. Khatra multiply me nahi; box ke size me hai.
- JavaScript me `Number` 2^53 − 1, lagbhag 9·10^15, tak exact hai. Hamara sabse bada jawab 10^14 hai, isliye yahan saada `Number` kaafi hai, aur `BigInt` ki zaroorat nahi.

### Brute force

Base 10 me 100 se guna karna bas aakhir me 2 zeros likhna hai. To hum input ko text ki tarah le sakte hain:

```text
READ the digits of r as text
PRINT those digits, then "00"
```

Ye kabhi overflow nahi hota, kyunki ye kabhi number rakhta hi nahi. Ye achha checker hai. Par ye sirf isliye chalta hai kyunki 100 10 ki power hai, aur asli programs ko aksar number khud chahiye, jaise bahut saare amounts jodne ke liye.

### Optimal

`r` aur jawab ko 64 bits me rakho:

```text
READ r            (already in long long / long)
paise ← r * 100   (up to 10^14)
PRINT paise       (%lld in C)
```

**Ek galat mod.** "Rupees chhote numbers hain, to `int r` theek hai." C++ me `int` me `cin >> r` 75000000000 par fail hota hai. `r` me jo value bachti hai wo input nahi hai. Java me `in.nextInt()` `Integer.parseInt` bulata hai, jo 2147483647 se aage ke number par exception phenkta hai, isliye program Runtime Error ke saath crash hota hai. Baad me `1LL` se multiply karna madad nahi kar sakta, kyunki input pehle hi kho chuka hai.

**Ek aur galat mod.** C code `%lld` se padhta hai aur `long long` me multiply karta hai, phir `%d` se chhaapta hai. `printf` `%d` wali value ko `int` maanta hai, isliye sirf neeche ke 32 bits bahar aate hain. 21474837 ke liye ye negative number chhaapta hai, jabki box me value sahi hai.

> **Note:** C me format type se match hona chahiye, `scanf` me bhi aur `printf` me bhi. `long long` dono baar `%lld` ke saath jaata hai. Compiler iske baare me sirf warning de sakta hai, aur warning aasaani se chhoot jaati hai.

## Code likho

Kaam 2 chhoti lines ka hai. Submit se pehle ye check karo:

- Kya `r` `long long` (C, C++) ya `long` (Java) me padha gaya hai, `int` me nahi?
- Kya jawab usi 64-bit type me rakha hai?
- C me kya `scanf` aur `printf` dono me `%lld` hai?
- Kya maine sirf number chhapa, shabd `paise` ke bina?
- Kya maine `2147483648` aur `1000000000000` test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `250` par dry-run karte hain.

[[visual:paise-ledger-dry-run]]

| Step | r | paise | printed |
|---|---|---|---|
| read | 250 | – | – |
| convert | 250 | 25000 | – |
| print | 250 | 25000 | `25000` |

Ab kaagaz par `1000000000000` ke liye karo. Read wali row me 1000000000000 aana chahiye, aur convert wali row me 100000000000000. `int r` ke saath read wali row hi galat hoti, kisi bhi multiply se pehle.

**Time complexity (samay) kya hai?** O(1). Ek multiply aur ek print. Text wala brute force O(D) hai, jahan D digits ki ginti hai, zyada se zyada 13.

**Space complexity kya hai?** O(1): 2 boxes, `r` aur `paise`.

**Dilchasp observations.**

- Padhte waqt ke bugs sabse mushkil se dikhte hain, kyunki multiply wali line bilkul sahi lagti hai.
- Yahan Java zor se fail hoti hai (ek exception) jabki C++ chup-chaap fail hota hai (ek galat number). Dono galat hain.
- Paise ko poore paise me rakhna banking software ki asli aadat hai, kyunki poore numbers exact hote hain.

**Aam galtiyan.**

- `int r`, ya Java me `in.nextInt()`.
- `long long` ke liye `scanf` ya `printf` me `%d`.
- `25000` ki jagah `25000 paise` chhapna.
- Paise ke liye `double`: bada amount apne aakhri digits kho sakta hai.

> **Note:** Formula dekhne se pehle input ke bounds dekho. Agar koi bound 2·10^9 se aage hai, to jis variable me aap padhte ho wo 64-bit hona chahiye.

**Related problems.** `seconds-in-days-big` dino ki ginti ko 86400 se multiply karta hai aur isi wajah se ek 64-bit side maangta hai. `stacked-boxes-volume` me inputs chhote aur jawab bada hai, isliye wahan sirf multiply ko dhyaan chahiye.

**Interview follow-up.** Agar input me paise bhi hote, jaise `250.75`? Tab aap 2 hisse poore numbers ki tarah padhte, rupees aur paise, aur 64 bits me `rupees * 100 + paise` nikaalte. Aap ise kabhi `double` me nahi padhte, kyunki paisa exact rehna chahiye.

**Jo value aap padhte ho uska type check karo, sirf jawab ka nahi: 64-bit multiply us input ko nahi bacha sakta jo pehle hi toot chuka ho.**
