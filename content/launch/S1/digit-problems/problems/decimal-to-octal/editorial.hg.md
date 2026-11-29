## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Use base 8 (octal) me chhapo, baayein se daayein, bina aage ke zeros ke. Number 0 `0` chhapta hai.**

```text
Input:  100
Output: 144
```

Ye pichhle problem ka binary tareeka hai, 2 ki jagah 8 ke saath. Har jagah apne daayein wali jagah se 8 guna keemat ki hai: 1, 8, 64, 512, aur aage. Hum pehle sabse badi jagah dhoondhte hain aur 1 tak neeche chalte hain, har jagah par ek digit chhaapte hue. Yahan naya sabak khud jagah ki value ke baare me hai: wo badi ho jaati hai, aur use badhaane ka tareeka overflow kar sakta hai.

## Samasya samjho

**Input.** Ek poora number `n`, Sadanand ki machhliyon ki pakad. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Na koi pack, na khuli machhli: `0` chhapo.
- Kya `n` 10^18 ho sakta hai? **Haan.** Usme 20 octal digits hain, kyunki 8^19 ≤ 10^18 < 8^20.
- Jagah ki value `p` kitni badi hoti hai? 8^19 = 144115188075855872 tak. Ye 2147483647 se bahut aage hai, isliye sirf `n` nahi, `p` ko bhi `long long` ya `long` hona chahiye.
- Kaunse digits aa sakte hain? Sirf 0 se 7. Ek jagah zyada se zyada 7 rakh sakti hai, kyunki unme se 8 agli jagah ka ek ban jaate.

**Output.** `0` se `7` tak ke digits ki ek line. Pehla digit `0` nahi hota, sirf number 0 ko chhodkar.

**Process.** 8 ki wo sabse badi power dhoondho jo `n` se zyada na ho; use `p` kaho. Phir, jab tak `p > 0`: `n / p` chhapo, `n % p` rakho, aur `p = p / 8` karo.

> **Note:** Kahani me digits packs ki ginti hain. 100 machhliyaan 1 crate (64 machhliyaan), 4 tokriyaan (32 machhliyaan) aur 4 khuli machhliyaan banati hain: `144`. Har ginti 8 se kam hai, warna wo agla bada pack bhar deti.

## Hal tak pahuncho

Chalo kuch pakad haath se pack karte hain.

**Udaharan 1:** `100` → `144`

Kyun ye example? Ye pehla sample hai. 8 ki wo sabse badi power jo 100 se zyada nahi, 64 hai. 100 / 64 = 1, baaki 36. 36 / 8 = 4, baaki 4. 4 / 1 = 4, baaki 0. Digits 1, 4, 4 hain.

**Udaharan 2:** `512` → `1000`

Kyun ye example? Ye doosra sample hai. 512 = 8^3, isliye pehla digit 1 hai aur uske turant baad `n` 0 hai. 3 jagahein 64, 8 aur 1 ko abhi bhi apna `0` chahiye. Loop `p` par chalna chahiye, `n` par nahi.

**Udaharan 3:** `0` → `0`

Kyun ye example? Ye khaas case hai. `p = 1` aur test `p <= n / 8` ke saath, `p` kabhi nahi badhta. Chhapne wala loop ek baar chalta hai aur 0 / 1 = 0 chhapta hai.

**Udaharan 4:** `1000000000000000000` → 20 digits ki ek line

Kyun ye example? Ye sabse bada input hai, aur yahin jagah ki value maayne rakhti hai. `p` ko 8^19 tak chadhna hai. Agar `p` ek `int` hota, to wo 8^11 = 8589934592 nahi rakh paata, aur pehli jagah ki khoj toot jaati.

**Observations.**

- Octal digits ki ginti utni hai jitni baar `p` `n` se aage jaane se pehle 8 guna badh sake, plus 1.
- Ek octal digit bilkul 3 binary digits ke barabar hai, kyunki 8 = 2^3. Isliye octal roop binary roop ka lagbhag ek tihaai lamba hai: 60 ki jagah 20 digits.
- Chhapne wala loop binary wale jaisa hi hai, 2 ki jagah 8 ke saath. Sirf base badalta hai.

### Brute force

Remainders lo aur ek text banao, har naye digit ko aage rakhte hue:

```text
IF n == 0: PRINT "0"
text ← ""
WHILE n > 0:
    text ← (n mod 8) + text
    n ← n / 8
PRINT text
```

Hamara test tool ise checker ki tarah use karta hai. Har digit ko aage rakhne se remainders ka kram theek ho jaata hai. Par isme badhta hua text chahiye, jabki lesson ka tareeka har digit turant chhapta hai, sirf numbers ke saath.

### Optimal

```text
READ n              (64-bit)
p ← 1               (64-bit)
WHILE p ≤ n / 8:
    p ← p × 8
WHILE p > 0:
    PRINT n / p     (no space, no new line)
    n ← n mod p
    p ← p / 8
PRINT new line
```

**`p <= n / 8` kyun?** Seedha test `p * 8 <= n` hai: "kya main ek jagah aur badh sakta hoon?" Par `p * 8` `p` se 8 guna bada ek naya number banata hai, aur wo naya number shayad fit na ho. `n / 8` sirf chhota number banata hai. Jab kuch overflow nahi hota, dono test ek hi jawab dete hain, isliye surakshit wale ki koi keemat nahi.

**Ek galat mod: `int` jagah ki value aur `p * 8 <= n`.** Ye overflow ka jaal kaam karte hue hai. Java me maan lo `p` ek `int` hai. Wo 1, 8, 64, aur aage 8^10 = 1073741824 tak badhta hai. Agla test `p * 8` ko `int` me nikaalta hai: 8^11 fit nahi hota, aur wo ghoomkar 0 ban jaata hai. To `0 <= n` true hai, `p` 0 ban jaata hai, aur uske baad `0 * 8 <= n` hamesha true hai. Loop kabhi khatam nahi hota, aur judge Time Limit Exceeded kehta hai. 2^30 se upar ka har `n` isse takraata hai.

**Ek aur galat mod: remainders turant chhapna.** `n % 8` aakhri octal digit pehle deta hai, isliye use turant chhapna number ko ulta likhta hai: 100 `441` ban jaata hai.

**Teesra galat mod: aage nikal kar peeche aana.** Kuch code jagah `while (p <= n) p = p * 8;` se dhoondhta hai aur phir `p = p / 8;` karta hai. Ye har positive `n` ke liye chalta hai. 0 ke liye pehla loop kabhi nahi chalta, `p` 1 hai, aur `p / 8` use 0 bana deta hai. Tab chhapne wala loop kuch nahi karta, aur line khaali rehti hai.

> **Note:** Overflow sirf jawab ke saath nahi hota. Har badhne wale helper variable, jaise jagah ki value ya power, ke liye wahi sawaal chahiye: "Ye kitna bada ho sakta hai, aur kya agla kadam seema paar kar sakta hai?"

## Code likho

Submit se pehle ye check karo:

- Kya `n` aur `p` dono `long long` (C, C++) ya `long` (Java) hain?
- Kya khoj `p <= n / 8` jaanchti hai, `p * 8 <= n` nahi?
- Kya `p` 1 se shuru hota hai, taaki 0 `0` chhaape?
- Kya chhapne wala loop `p > 0` se chalta hai?
- Kya har digit bina space ke chhapta hai, aur line ek baar khatam hoti hai?
- Kya har chhapa digit 0 aur 7 ke beech hai?

[[code-tabs]]

JavaScript me code `BigInt` use karta hai, kyunki 10^18 `Number` ki sahi range se aage hai. `BigInt` overflow nahi ho sakta, par C++, Java aur C wale versions ho sakte hain, isliye unhe surakshit test chahiye.

## Jaancho aur seekho

Chalo code ko pehle sample, `100`, par dry-run karte hain.

[[visual:octal-dry-run]]

Pehle `p` 8 aur phir 64 tak badhta hai. Wo 64 par rukta hai, kyunki 64 ≤ 100 / 8 = 12 false hai. Phir:

| Round | p | pehle n | digit n / p | baad me n |
|---|---|---|---|---|
| 1 | 64 | 100 | 1 | 36 |
| 2 | 8 | 36 | 4 | 4 |
| 3 | 1 | 4 | 4 | 0 |

Ab `p` 0 ho jaata hai aur loop rukta hai. Line `144` padhti hai. Jaancho: 1 · 64 + 4 · 8 + 4 · 1 = 100.

**Time complexity (samay) kya hai?** O(b), jahan `b` octal digits ki ginti hai: `p` dhoondhne me zyada se zyada 20 round aur chhapne me 20.

**Space complexity kya hai?** O(1): bas `n`, `p` aur digit.

**Dilchasp observations.**

- 2147483647, sabse bada `int`, octal me `17777777777` hai: ek 1 aur das 7. Ye pattern 31 binary ones ko 3 ke groups me baantne se aata hai, aage 1 bachta hai.
- 2^30 = 8^10, isliye 1073741824 octal me `1` aur das zeros hai. Yahi wo jagah hai jahan `int` jagah ki value tootna shuru karti hai, isiliye ye ek test hai.
- Base 16 bhi aise hi chalta hai, par digits 10 se 15 ko letters A se F ki tarah chhapna padta hai, jaisa lesson dikhata hai.

**Aam galtiyan.**

- `int` me `p * 8 <= n` se `p` badhaana, jisse loop kabhi khatam nahi hota.
- Remainders usi kram me chhapna jisme wo aate hain, jisse octal ulta ho jaata hai.
- `n` ke 0 hone par rukna, jisse aakhir ke zeros kho jaate hain.
- `n` = 0 ke liye kuch na chhapna.
- Aadat se binary code ka `p / 2` use karna, `p / 8` ki jagah.
- Har digit ke baad space chhapna.

> **Note:** Jab tum kisi milte-julte problem se code copy karte ho, to har constant check karo. Yahan binary version ka har 2 8 banna chahiye: khoj me, badhne wale kadam me, aur neeche utarne wale kadam me.

**Related problems.** `decimal-to-binary` base 2 ke saath yahi tareeka hai. `product-of-digits` yaad dilata hai ki badhne wali values, jaise guna, ko bhi 64-bit seema se jaanchna padta hai.

**Interview follow-up.** `n` ko 2 se 10 tak kisi bhi base `b` me kaise chhapoge, jo input se padha jaaye? Har 8 ko `b` se badlo. Phir poochho: `b` = 16 ke liye kya badalna padega, aur digits 10 se 15 ko `char` me cast kyun chahiye?

**Surakshit test `p <= n / 8` se 8 ki sabse badi power dhoondho, `p` ko 64-bit rakho, aur `p > 0` tak `n / p`, `n % p`, `p / 8` chhapo-karo; tab 0 bina extra code ke `0` chhapta hai.**
