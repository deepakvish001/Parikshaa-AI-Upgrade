## Samasya

**Ek vyakti ki age `age` hai (1 ≤ age ≤ 120). Agar `age` 18 ya usse zyada hai to `Can vote` chhapo, nahi to `Cannot vote yet` chhapo.**

```text
Input:  45
Output: Can vote
```

Yahan 2 cheezein sahi karni hain. Pehli hai boundary: jo bilkul 18 saal ka hai, wo vote de sakta hai. Doosri hai output text: judge aapki line ko expected line se letter-by-letter compare karta hai, isliye `can vote` ya `Cannot vote` galat jawab hai, chahe logic bilkul sahi ho.

## Samasya samjho

**Input.** Ek line me 1 poora number `age`. Starter ne use pehle se ek `int` me padh liya hai.

- Kya `age` bilkul 18 ho sakti hai? **Haan**, aur wo vyakti **vote de sakta hai**.
- Kya `age` 1 ho sakti hai? **Haan.** Meera Bhati ghar ke chhote bachchon ko bhi note karti hain.
- Kya `age` 120 ho sakti hai? **Haan**, input ki sabse badi age.
- Kya age poore numbers me hai? **Haan**, sirf poore saal.

**Output.** Ek line me 2 sentences me se ek: `Can vote` ya `Cannot vote yet`. Dono capital `C` se shuru hote hain, baaki small letters me hai, aur shabdon ke beech ek space hai.

**Process.** `age` ko 18 se compare karo. Agar 18 ya usse zyada hai, to vyakti vote de sakta hai. Agar 17 ya usse kam hai, to abhi vote nahi de sakta.

> **Note:** Output ke shabd jawab ka hissa hain. Unhe statement se apne code me character-by-character copy karo. Yaad se type mat karo.

## Hal tak pahuncho

Chalo kuch gharon me chalte hain.

**Udaharan 1:** `45` → `Can vote`

Kyun ye example? Ye pehla sample hai, aur 18 se saaf upar hai. Ye `if` raasta dikhata hai. Yahan `age > 18` aur `age >= 18` dono sahmat hain, isliye ye boundary test nahi karta.

**Udaharan 2:** `16` → `Cannot vote yet`

Kyun ye example? Ye doosra sample hai, 18 se 2 saal neeche. Ye `else` raasta aur lamba sentence dikhata hai, jiske aakhir me `yet` shabd hai.

**Udaharan 3:** `18` → `Can vote`

Kyun ye example? Ye boundary hai, akeli age jahan `>` aur `>=` alag jawab dete hain. `18 >= 18` true hai; `18 > 18` false hai. Jo abhi-abhi 18 ka hua hai, use waapas nahi bhejna chahiye.

**Udaharan 4:** `17` → `Cannot vote yet`

Kyun ye example? Ye boundary se theek neeche wali age hai. 18 ke saath milkar ye saabit karta hai ki 2 groups ke beech ki line bilkul sahi jagah par hai.

**Observations.**

- Ages 2 groups me bant ti hain: 1 se 17 vote nahi de sakte, aur 18 se 120 de sakte hain. 18 se ek comparison group bata deta hai.
- Boundary jodi hai 17 aur 18. Agar dono sahi jawab dein, to operator sahi hai.
- 2 output sentences ki lambai alag hai aur dono `Can` se shuru hote hain. Inme se ek galat type karna aasaan hai, isliye samples madad karte hain: unhe chalao aur text compare karo.

### Brute force

Vyakti ke birthdays ek-ek karke gino, aur dekho kab 18th aaya.

```text
READ age
grown_up ← false
FOR year FROM 1 TO age:
    IF year == 18:
        grown_up ← true
IF grown_up:
    PRINT Can vote
ELSE:
    PRINT Cannot vote yet
```

Ye dheema aur ghumaavdaar hai, aur isme loop hai, jo S1 me aage aata hai. Par ise `>` aur `>=` ke baare me sochna hi nahi padta: 18th birthday ya to aa gaya ya nahi. Isliye boundary ke liye ye accha checker hai.

### Optimal

```text
READ age
IF age >= 18:
    msg ← "Can vote"
ELSE:
    msg ← "Cannot vote yet"
PRINT msg
```

`45` ke liye test `45 >= 18` true hai, isliye `msg` `Can vote` banta hai. `16` ke liye test false hai, isliye `else` block `msg` ko `Cannot vote yet` banata hai. Bilkul ek block chalta hai.

Aap ise lesson wale "default, jo sirf kabhi-kabhi badle" shape me bhi likh sakte ho:

```cpp
string msg = "Cannot vote yet";
if (age >= 18) {
    msg = "Can vote";
}
cout << msg << "\n";
```

Ye chhoton wale jawab se shuru karta hai, aur sirf badon ke liye use badalta hai. Dono roop sahi hain.

**Ek galat mod.** `if (age > 18)`. Ye dono samples, 45 aur 16, pass kar leta hai. Par jo bilkul 18 ka hai, use `Cannot vote yet` milta hai. "18 ya usse zyada" me "ya" shabd hai, aur wahi "ya" `>=` ka `=` hai.

**Ek aur galat mod.** Sahi test, par output me typing ki galti: `can vote`, `CAN VOTE`, `Can Vote`, `Cannot vote`, ya `Can not vote yet`. Logic sahi hai, par us taraf ka har jawab reject hota hai. Judge andaaza nahi laga sakta ki aapka matlab kya tha.

> **Note:** Java me `System.out.println("Can vote")` text chhapta hai aur phir nayi line. Uske andar apna `"\n"` mat jodo, warna ek khaali line bhi chhapegi. Judge aakhir ki extra khaali lines ignore karta hai, par ye aadat saaf rakhna accha hai.

## Code likho

Submit se pehle ye check karo:

- Kya meri condition `age >= 18` hai, `age > 18` nahi?
- Kya `if` block me `Can vote` hai aur `else` block me `Cannot vote yet`?
- Kya maine dono sentences bilkul copy kiye, capital `C` aur `yet` shabd ke saath?
- Kya shabdon ke beech ek hi space hai?
- Kya maine 17, 18 aur har taraf ek saaf age test ki?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `45` par dry-run karte hain.

[[visual:voter-dry-run]]

| Input age | `age >= 18` | Kaunsa block chala | Output |
|---|---|---|---|
| 45 | true | if | Can vote |
| 18 | true | if | Can vote |
| 17 | false | else | Cannot vote yet |

Beech wali row `>` ko pakadti hai. Aakhri row chhoote hue `yet` ko pakadti hai.

**Time complexity (samay) kya hai?** O(1). Ek comparison aur ek print. Brute force `age` birthdays par chalta hai, isliye O(age) hai, zyada se zyada 120 steps.

**Space complexity kya hai?** O(1): ek `int` aur ek chhota sentence.

**Dilchasp observations.**

- Ye problem aur `pass-or-fail-mark` ek hi shape ke hain. Sirf number (33 ki jagah 18) aur 2 output texts badalte hain. Shape dikh jaaye to aap aise bahut se programs jaldi likh sakte ho.
- Age kahani ki koi detail nahi jise chhod do. Agar input "age mahino me" kehta, to wahi rule `age >= 216` hota. Hamesha unit check karo.
- Asal me "vote de sakta hai" ek fixed date par age se tay hota hai. Yahan input us date ki age pehle se deta hai, isliye code sirf compare karta hai.

**Aam galtiyan.**

- `>=` ki jagah `>`, jo 18 saal walon ko waapas bhej deta hai.
- Output me small letters, extra capitals, ya chhoota hua shabd.
- Shabdon ke beech do spaces, jaise `Can  vote`. Judge sirf line ke aakhir ke spaces ignore karta hai, beech ke nahi.
- `if (age >= 18)` ke turant baad `;`, jisse `if` block sabke liye chalta hai.

> **Note:** Jab problem sentences maange, to har taraf se kam se kam ek input test karo aur apna output expected text se aankh se milao. Jab 2 lines saath rakhi hon, to chhoota shabd aasaani se dikhta hai.

**Related problems.** `pass-or-fail-mark` me 33 ke saath yahi `>=` boundary hai. `bigger-of-two-if` fixed number se compare karne se aage badh kar 2 input numbers ko compare karta hai.

**Interview follow-up.** Agar kisi chhote vyakti ke liye ye bhi batana ho ki kitne saal bache hain, jaise `Cannot vote yet, wait 2 years`? Aap `else` block ke andar `18 - age` nikaaloge aur wahin chhapoge. Khud se poochho: kya us block me `18 - age` kabhi 0 ya negative hota hai? Nahi, kyunki `else` sirf tab chalta hai jab `age` 17 ya usse kam ho, isliye intezaar kam se kam 1 saal hai.

**"18 ya usse zyada" ko `age >= 18` me badlo, aur output sentences letter-by-letter copy karo.**
