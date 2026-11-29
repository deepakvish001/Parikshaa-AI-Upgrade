## Samasya

**Ek token par poora number `n` hai (−10^9 ≤ n ≤ 10^9). Agar `n` even hai to `EVEN` chhapo, nahi to `ODD` chhapo.**

```text
Input:  38
Output: EVEN
```

Ye is chapter ka pehla asli decision hai. Program ko 2 outputs me se ek chunna hai, aur choice input par depend karti hai. `if-else` bilkul isi kaam ke liye hai. Twist hai minus sign: kuch tokens negative hain, aur C, C++, Java aur JavaScript me negative number ka remainder bhi negative aata hai.

## Samasya samjho

**Input.** Ek line me 1 poora number `n`. Starter ne use pehle se ek `int` me padh liya hai.

- Kya `n` negative ho sakta hai? **Haan**, −10^9 tak.
- Kya `n` 0 ho sakta hai? **Haan.** 0 even hai, kyunki 0 = 2 × 0 aur remainder 0 hai.
- Kya `n` `int` me fit hota hai? **Haan.** 10^9 `int` ki limit, lagbhag 2.1 × 10^9, se neeche hai.

**Output.** Ek line par ek shabd: `EVEN` ya `ODD`, capital letters me.

**Process.** `n` ko 2 se divide karo aur remainder dekho. Remainder 0 hai to number even hai. Kuch aur hai to number odd hai.

> **Note:** C, C++, Java aur JavaScript me remainder left wale number ka sign leta hai. Isliye `-15 % 2` `-1` hai, aur `-4 % 2` `0` hai. Python me `-15 % 2` `1` hai. Sirf 0 hi aisa remainder hai jiska matlab har language me same hai.

## Hal tak pahuncho

Chalo kuch tokens haath se baant te hain.

**Udaharan 1:** `38` → `EVEN`

Kyun ye example? Ye pehla sample hai. 38 = 2 × 19, isliye remainder 0 hai. Ek saadha positive even number basic `if` raasta dikhata hai.

**Udaharan 2:** `-15` → `ODD`

Kyun ye example? Ye doosra sample hai, aur isi me trap hai. −15 = 2 × (−7) − 1, isliye C++ `-15 % 2` ko `-1` deta hai. Remainder 0 nahi hai, isliye number odd hai. Par ye 1 bhi nahi hai.

**Udaharan 3:** `0` → `EVEN`

Kyun ye example? Zero wo number hai jise log bhool jaate hain. `0 % 2` har language me 0 hai, isliye zero even hai. Jo program sirf "positive" numbers ke baare me sochta hai, wo yahan galti kar sakta hai.

**Udaharan 4:** `-1` → `ODD`

Kyun ye example? Ye sabse chhota negative odd number hai. C++ aur Java me iska remainder `-1` hai, isliye trap ke liye ye ek chhota test hai.

**Observations.**

- `n % 2` ka remainder sirf 3 values ho sakta hai: `0`, `1` ya `-1`. `1` positive odd numbers se aata hai, `-1` negative odd numbers se.
- "Even" ka ek remainder hai, `0`. "Odd" ke do remainders hain, `1` aur `-1`.
- Isliye safe sawaal hai "kya remainder 0 hai?". Even numbers ke liye iska ek hi jawab hai, sign chahe jo ho.

### Brute force

Number ko text ki tarah padho, aur sirf uska aakhri character dekho. Base 10 me number tabhi even hai jab aakhri digit 0, 2, 4, 6 ya 8 ho. Minus sign aage hota hai, isliye wo matter nahi karta.

```text
READ n as text
last ← the last character of n
IF last is one of 0 2 4 6 8:
    PRINT EVEN
ELSE:
    PRINT ODD
```

Ye accha check hai, aur ise kabhi negative remainder nahi milta. Par isme string ka kaam chahiye, aur ye asli idea chhupa deta hai: even hona 2 se division ki baat hai.

### Optimal

```text
READ n
r ← n % 2
IF r == 0:
    PRINT EVEN
ELSE:
    PRINT ODD
```

`38` ke liye `r` 0 hai, condition true hai, aur `if` block `EVEN` chhapta hai. `-15` ke liye C++ me `r` `-1` hai, condition false hai, aur `else` block `ODD` chhapta hai. Har baar bilkul ek block chalta hai.

**Ek galat mod.** Bahut se beginners pehle odd ka test likhte hain:

```cpp
if (n % 2 == 1) {
    cout << "ODD\n";
} else {
    cout << "EVEN\n";
}
```

Ye har positive number ke liye sahi hai, isliye `38` aur `7` pass kar leta hai. Par `-15` ke liye `n % 2` `-1` hai. Test `-1 == 1` false hai, isliye `else` block chalta hai aur `EVEN` chhapta hai. Ye aadhe negative numbers ke liye galat hai. Python me ye code chal jaata hai, kyunki Python ka remainder kabhi negative nahi hota. Isi wajah se Python se C++ ya Java par jaate waqt ye bug aur mushkil se dikhta hai.

**Ek aur galat mod.** Sahi test, par shabd galat blocks me: `if (n % 2 == 0)` to `ODD` chhapo. Har ek jawab ulta ho jaata hai. Apna code zor se padho: "agar remainder 0 hai, to even hai."

> **Note:** Agar odd test karna hai, to `n % 2 != 0` likho. Ye ek hi test me `1` aur `-1` dono ko cover karta hai. Jab number negative ho sakta hai, tab remainder ko kabhi `1` se compare mat karo.

## Code likho

Submit se pehle ye check karo:

- Kya meri condition `n % 2 == 0` (ya `n % 2 != 0`) hai, aur `n % 2 == 1` nahi?
- Kya condition ke andar main `==` use karta hoon, `=` nahi?
- Kya `EVEN` usi block me chhapta hai jo remainder 0 hone par chalta hai?
- Kya dono shabd capital letters me hain?
- Kya maine `-15`, `0` aur `38` test kiye?

[[code-tabs]]

C++ aur Java code remainder ko ek variable `r` me rakhte hain, taaki dry run me wo dikhe. C aur JavaScript code seedha `n % 2 == 0` test karte hain. Dono roop ek hi decision hain.

## Jaancho aur seekho

Chalo code ko sample `38` par dry-run karte hain.

[[visual:even-odd-dry-run]]

| Step | n | r | Kaunsa block chala | word |
|---|---|---|---|---|
| read | 38 | – | – | – |
| rem | 38 | 0 | – | – |
| check | 38 | 0 | if | EVEN |

Phir `EVEN` chhapta hai. Ab `-15` ke liye yahi table dimaag me banao: C++ me `r` `-1` hai, test `r == 0` false hai, `else` block chalta hai, aur `ODD` chhapta hai.

**Time complexity (samay) kya hai?** O(1). Ek remainder, ek comparison aur ek print. Brute force ek character dekhta hai, jo zyada se zyada 11 characters wale number ke liye bhi O(1) hai.

**Space complexity kya hai?** O(1): ek `int` aur ek chhota shabd.

**Dilchasp observations.**

- Python me `-15 % 2` `1` hai, kyunki Python ka `%` right wale number ka sign leta hai. Isliye wahi `n % 2 == 1` line Python me sahi hai aur C++ me galat. Ek negative number wala test ye fark turant dikha deta hai.
- Number line par even aur odd numbers baari-baari aate hain: −2, −1, 0, 1, 2. Isliye kisi bhi random range me lagbhag aadhe tokens har table par jaate hain.
- Aakhri digit wala idea isliye chalta hai kyunki 10 even hai. Base 3 me ye kaam nahi karta.

**Aam galtiyan.**

- Odd test ke roop me `n % 2 == 1`, jo negative odd numbers par fail hota hai.
- Shabd galat blocks me chhapna.
- `if (n % 2 = 0)`, ek `=` ke saath. C++ aur Java me ye compile hi nahi hota, jo accha hai: compiler ise pakad leta hai.
- `Even` ya `even` likhna. Judge ko bilkul `EVEN` chahiye.

> **Note:** Jab bhi problem negative numbers allow kare, apne tests me kam se kam ek negative odd number rakho. Ye sabse aam remainder bug pakadta hai.

**Related problems.** `pass-or-fail-mark` bhi yahi 2-raasta choice karta hai, par remainder ki jagah pass mark se comparison ke saath. `divisible-by-k` yahi sawaal kisi bhi `k` ke liye poochhta hai, sirf 2 ke liye nahi.

**Interview follow-up.** Kya `%` ke bina even ya odd test kar sakte ho? Haan: C++ aur Java me `(n & 1) == 0` number ka aakhri bit dekhta hai, aur ye negative numbers ke liye bhi sahi hai, kyunki wo two's complement me store hote hain. Bit tricks aap bahut baad me milenge.

**Even ya odd ke liye hamesha `n % 2 == 0` test karo: remainder 0 ka matlab har sign ke liye even hai.**
