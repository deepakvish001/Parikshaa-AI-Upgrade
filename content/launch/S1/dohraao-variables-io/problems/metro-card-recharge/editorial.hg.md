## Samasya

**Ek wallet me `b` paise hain (0 ≤ b ≤ 10^12). Usme `k` recharges hote hain (0 ≤ k ≤ 10^6), har ek `r` paise ka (1 ≤ r ≤ 10^6). Naya balance `b + k × r` chhapo.**

```text
Input:  3000000000 2500 1000000
Output: 5500000000
```

Formula ek line ka hai, aur aap ise Class 5 me hal kar lete. Ye revision problem **range** ke baare me hai. Jawab ki har value sabse bade `int` se aage ja sakti hai, isliye asli kaam har step par sahi type chunna hai.

## Samasya samjho

Chalo 3 sawaal paper par answer karte hain: input, process, output.

**Input.** Ek line me 3 poore numbers. Starter ne `b` ko 64-bit box me (C aur C++ me `long long`, Java me `long`), aur `k` aur `r` ko `int` boxes me pehle se padh liya hai.

- Kya `b` 0 ho sakta hai? **Haan**, ek khaali wallet.
- Kya `k` 0 ho sakta hai? **Haan**, bina recharge ka din. Tab jawab bas `b` hai.
- Kya `r` 0 ho sakta hai? **Nahi.** Ek recharge kam se kam 1 paisa jodta hai.

Ab sabse zaroori hissa: har step ki sabse badi value.

| Step | Sabse badi value | int me aata hai? |
|---|---|---|
| b | 10^12 | nahi |
| k × r | 10^12 | nahi |
| b + k × r | 2 × 10^12 | nahi |

Sabse bada `int` 2147483647 hai, 2 × 10^9 se thoda zyada. 3 rows usse bahut aage hain.

**Process.** `k` ko `r` se multiply karo, 64-bit me. Use `b` me jodo, 64-bit me.

**Output.** Ek poora number, paise me naya balance.

> **Note:** `k` aur `r` dono alag alag `int` me aa jaate hain. Isiliye starter unhe `int` rakhta hai. Khatra inputs se nahi, **product** se hai. Do chhote box mil kar ek bahut badi value bana sakte hain.

## Hal tak pahuncho

Chalo kuch wallets haath se nikaalte hain.

**Example 1:** `45000 4 50000` → `245000`

Kyun ye example? Ye pehla sample hai, aur sab kuch chhota hai. 4 × 50000 = 200000, aur 45000 + 200000 = 245000. Yahan koi bhi type chalta hai, isliye ye test akela overflow nahi pakad sakta.

**Example 2:** `3000000000 2500 1000000` → `5500000000`

Kyun ye example? Ye doosra sample hai. Balance, product aur jawab, teeno 2147483647 se aage hain. Is raaste me kahin bhi `int` wala program yahan fail hota hai.

**Example 3:** `7 1000000 3000` → `3000000007`

Kyun ye example? Balance bahut chhota hai, isliye jis program ne sirf `b` ko 64-bit banaya, wo safe mehsoos karta hai. Par `k × r` = 3000000000 `int` me nahi aata. `int k, r` ke saath, C++ `k * r` ko int me nikalta hai, galat value paata hai, aur uske baad hi use `b` me jodta hai.

**Example 4:** `2147483648 0 1` → `2147483648`

Kyun ye example? Koi recharge nahi, isliye koi product hi nahi. Par balance khud sabse bade `int` se 1 zyada hai. Java me `nextInt()` se `b` padhne wala program crash hota hai, aur C me `%d` galat value store karta hai.

**Observations.**

- Result ka type uske operands ke types se tay hota hai, us box se nahi jisme wo jaata hai. `long long total = b + k * r;` abhi bhi `k * r` int me karta hai.
- Multiply ko 64-bit banane ke liye ek 64-bit operand kaafi hai. `1LL * k * r` pehle step ko `long long` bana deta hai, aur baaki uske peeche chalta hai.
- Python me poore numbers zaroorat ke hisaab se badhte hain aur kabhi overflow nahi hote. JavaScript me `Number` lagbhag 9 × 10^15 tak exact hai, aur hamara sabse bada jawab 2 × 10^12 hai, isliye simple numbers theek hain.

> **Note:** C++ me signed `int` overflow undefined behaviour hai. Asal me ye aksar ghoom jaata hai, aur `2500 * 1000000` ban jaata hai `-1794967296`. Phir `3000000000 + (-1794967296)` `1205032704` chhaapta hai. Program crash nahi hota: wo chupchaap galat number chhaap deta hai.

### Brute force

Wahi karo jo travel desk karta hai: ek ek karke recharge. `b` se shuru karo aur `r` ko `k` baar jodo.

```text
READ b, k, r
balance ← b
REPEAT k times:
    balance ← balance + r
PRINT balance
```

Python me ye safe hai, kyunki Python ke poore numbers kabhi overflow nahi hote. Ye 10^6 tak steps karta hai, jo checker ke liye theek hai. Aap abhi loops nahi jaante, isliye ise sirf tester ka tool samjho.

### Optimal

```text
READ b (64-bit), k, r
added ← (64-bit) k × r
total ← b + added
PRINT total
```

C aur C++ me `1LL * k * r` likho. Java me `(long) k * r` likho. Cast `k` par baitha hai, jo pehla operand hai, isliye multiply khud 64-bit me hota hai.

**Ek galat mod.** C++ me `int k, r` ke saath `long long total = b + k * r;`. Ye sahi dikhta hai, kyunki `total` `long long` hai aur `b` bhi. Par `k * r` pehle nikalta hai, int me, aur overflow hota hai. Example 3 galat value chhaapta hai.

**Ek aur galat mod.** Java me `int b = in.nextInt();`. Input `3000000000` fit nahi hota, isliye `Integer.parseInt` error throw karta hai aur program crash hota hai. `b` ko `in.nextLong()` se padho.

**Teesra galat mod.** Java me `(long) (k * r)`. Brackets `k * r` ko pehle, int me, chalaate hain. Cast phir ek pehle se galat value ko chauda karta hai.

## Code likho

Submit se pehle ye check karo:

- Kya `b` 64-bit type me hai, `nextLong()` ya `%lld` se padha hua?
- Kya multiply 64-bit operand se shuru hota hai: `1LL * k * r` ya `(long) k * r`?
- Kya cast `k` par hai, `(k * r)` par nahi?
- Kya main C me `%lld` se chhaapta hoon?
- Kya `7 1000000 3000` `3000000007` chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `45000 4 50000` par dry-run karte hain.

[[visual:wallet-dry-run]]

| Step | b | k | r | added | total |
|---|---|---|---|---|---|
| read | 45000 | 4 | 50000 | – | – |
| added | 45000 | 4 | 50000 | 200000 | – |
| total | 45000 | 4 | 50000 | 200000 | 245000 |

Phir program `245000` chhaapta hai. Ab doosre sample ke liye yahi table paper par banao: `added` column me 2500000000 aata hai. Yahi wo cell hai jahan `int` toot jaata.

**Time complexity (samay) kya hai?** O(1). 1 multiplication, 1 addition aur 1 print. Brute force O(k) hai, 10^6 additions tak.

**Space complexity kya hai?** O(1): kuch number boxes.

**Dilchasp observations.**

- Range table 1 minute ki aadat hai jo zyaadatar overflow bugs ko code likhne se pehle hi pakad leti hai.
- Chhota sample overflow chhupa sakta hai. Judge ke hidden tests me hamesha sabse badi values hoti hain, isliye aapke tests me bhi honi chahiye.
- Paisa paise me rakhne se decimals bachte hain. Asli billing code me ye aam trick hai: sabse chhoti unit ko poore number ki tarah store karo.

**Aam galtiyan.**

- `int` product: `int k, r` ke saath `b + k * r`.
- `b` ko `int` ki tarah padhna.
- Der se cast: `(long) (k * r)`.
- C me `long long` ko `%d` se chhapna.

> **Note:** Submit se pehle apna code ek baar constraints ke sabse bade input par chalao, jaise `1000000000000 1000000 1000000`. Agar wo `2000000000000` nahi chhaapta, to koi step abhi bhi int me hai.

**Related problems.** `name-age-next-year` bhi "jo tha usme jodo" hai, chhote numbers ke saath aur dhyaan reading par. `rice-bags-and-loose` ek bade stock ko `/` aur `%` se baantta hai, jahan type check phir maayne rakhta hai.

**Interview follow-up.** Agar `k` aur `r` dono 10^10 tak ho sakte? Tab `k × r` 10^20 tak pahunch sakta hai, jo lagbhag 9.2 × 10^18 ki 64-bit limit se bhi aage hai. Aapko big-number type (Python ka `int`, Java ka `BigInteger`) ya multiply se pehle warning dene wala check chahiye hoga. Har type kahan khatam hota hai, ye jaanna pehla kadam hai.

**Har step ki sabse badi value likho, aur multiply se pehle 64-bit me chauda karo, baad me nahi.**
