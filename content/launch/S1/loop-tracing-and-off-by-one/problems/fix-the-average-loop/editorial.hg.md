## Samasya

**Starter `n` aur phir `n` marks padhta hai, aur use unka average bilkul 2 decimals ke saath chhapna chahiye. Wo chalta hai, lekin usme 2 bugs hain. Dono dhoondho aur theek karo.**

```text
Input:  5
        72 85 64 90 57
Output: 73.60
```

Ye sawaal naya program likhne ka nahi hai. Ye ek pehle se bane program ko padhne, use haath se chalane, aur wo exact line dhoondhne ka hai jahan wo galat hota hai. Yahi is chapter ki skill hai: trace table "jawab galat hai" ko "round 5 kabhi chalta hi nahi" me badal deti hai.

## Samasya samjho

**Input.** Line 1 me `n` hai. Line 2 me `n` marks hain. Starter ne `n` pehle se padh liya hai, aur uska loop marks padhne ke liye hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab average wahi ek mark hai, jaise `67.00`.
- Kya koi mark 0 ho sakta hai? **Haan.** 0 mark bhi ginta hai: wo average ko neeche kheenchta hai.
- Kya average hamesha poora number hota hai? **Nahi.** 368 / 5 = 73.6 hai, isliye wo `73.60` chhapta hai.
- Total kitna bada ho sakta hai? Zyada se zyada 10^5 × 100 = 10^7, jo `int` me aa jaata hai.

**Output.** 1 number, point ke baad bilkul 2 digits ke saath.

**Process.** Saare `n` marks ko `total` me jodo. `total` ko `n` se decimal ki tarah divide karo. 2 decimals ke saath chhapo.

> **Note:** Statement batata hai ki bilkul 2 bugs hain. Pehla bug milne par ruko mat. Ek bug theek kiya program bhi zyadatar tests par galat jawab de sakta hai.

## Hal tak pahuncho

Starter ka mukhya hissa (C++ tab aisa dikhta hai):

```text
total = 0
for (i = 1; i < n; i++)
    read mark; total = total + mark
average = total / n        // total and n are both int
print average with 2 decimals
```

Chalo ise pehle sample par trace karte hain, `n` = 5.

| i | i < 5? | padha mark | total |
|---|---|---|---|
| 1 | haan | 72 | 72 |
| 2 | haan | 85 | 157 |
| 3 | haan | 64 | 221 |
| 4 | haan | 90 | 311 |
| 5 | nahi: ruko | koi nahi | 311 |

Trace **bug 1** dikhata hai. Loop 1 se shuru hota hai aur `i` ke 5 hote hi ruk jaata hai, isliye sirf 4 round chalta hai. Mark 57 kabhi padha hi nahi jaata. 1 se shuru hone wale loop ko `n` round chalne ke liye `i <= n` chahiye. 0 se shuru hone wale loop ko `i < n` chahiye. Starter dono ko mila deta hai.

Ab division. 2 `int` values ke saath `311 / 5` 62 deta hai, 62.2 nahi. Uske baad hi 62 `double` me 62.0 ki tarah rakha jaata hai. Yahi **bug 2** hai: `double` ke dekhne se pehle hi decimal hissa gayab ho chuka hai. Isliye program `62.00` chhapta hai, wahi number jo Shobha ma'am ne board par dekha.

**Udaharan 1:** `5` / `72 85 64 90 57` → `73.60`

Kyun ye example? Ye dono bugs ek saath dikhata hai. Total 368 hona chahiye, aur average 73.6. Starter 57 aur 0.6 dono kho deta hai.

**Udaharan 2:** `4` / `88 92 79 100` → `89.75`

Kyun ye example? Ye 2 bugs ko alag karta hai. Sirf loop theek karne par `89.00` milta hai. Sirf division theek karne par 259 / 4 = `64.75` milta hai. Har aadha fix apne tareeke se fail hota hai.

**Udaharan 3:** `1` / `67` → `67.00`

Kyun ye example? Ye sabse chhota case hai. Starter ka loop 0 round chalta hai, kyunki `1 < 1` false hai. Total 0 rehta hai, aur wo `0.00` chhapta hai.

**Udaharan 4:** `3` / `50 50 50` → `50.00`

Kyun ye example? Yahan poore number wala division koi nuksaan nahi karta, kyunki 150 / 3 bilkul 50 hai. Aisa test bug 2 ko chhupa deta hai. Isliye decimal average wale tests bhi chahiye.

### Brute force

Ek alag tareeka decimals se poori tarah bachta hai. Saare marks ek list me rakho, unhe jodo, aur poore numbers se round karo, jaise kaagaz par karte ho:

```text
hundredths ← (2 × total × 100 + n) div (2 × n)
PRINT hundredths div 100, ".", hundredths mod 100 (2 digits)
```

368 aur 5 ke liye: (73600 + 5) div 10 = 7360, isliye jawab 73.60 hai. Ye likhne me lamba hai lekin check karne ke liye achha hai, kyunki isme koi `double` nahi hai.

### Optimal

Bas 2 lines theek karo aur baaki sab waisa hi rakho:

```text
FOR i FROM 1 TO n (both included): total ← total + mark
average ← total / n as a decimal
PRINT average with 2 decimals
```

C, C++ aur Java me loop `i <= n` ban jaata hai aur division `(double) total / n`. Python me `range(1, n)` ban jaata hai `range(1, n + 1)` aur `//` ban jaata hai `/`. JavaScript me loop `i <= n` ban jaata hai aur `Math.floor` hat jaata hai.

**Ek galat mod: `(double) (total / n)`.** Ye cast jaisa dikhta hai, lekin brackets `int` division ko pehle kara dete hain. Cast chalne tak 311 / 5 pehle hi 62 ho chuka hai. `total` ko cast karo, result ko nahi.

**Ek aur galat mod: `n - 1` se divide karna.** Jab dikhe ki loop `n - 1` marks padhta hai, to mann karta hai ki milane ke liye `n - 1` se divide kar do. Ab average galat marks ka hai. Loop theek karo, divisor nahi.

> **Note:** Ek cheez badlo, samples chalao, phir agli badlo. Agar ek saath 3 lines badli aur jawab ab bhi galat hai, to pata nahi chalega kaunsa badlaav kharab tha.

## Code likho

Submit karne se pehle ye check karo:

- Kya loop bilkul `n` round chalta hai? `n` = 1 aur `n` = 2 ke liye gino.
- Kya cast `total` par hai, division se pehle?
- Kya output bilkul 2 decimals ke saath chhapta hai, jaise `67.00`, `67` nahi?
- Kya tumne trace karte waqt joda hua har debug print hata diya?

[[code-tabs]]

Tabs theek kiya hua program dikhate hain. Har theek ki hui line par ek comment hai, taaki tum use starter se mila sako.

## Jaancho aur seekho

Chalo theek kiye code ka pehle sample par dry run karte hain.

[[visual:average-fix-dry-run]]

| i | mark | total baad me |
|---|---|---|
| 1 | 72 | 72 |
| 2 | 85 | 157 |
| 3 | 64 | 221 |
| 4 | 90 | 311 |
| 5 | 57 | 368 |

Ab round 5 chalta hai, kyunki `5 <= 5` true hai. Phir 368 / 5 = 73.6, jo 73.60 chhapta hai.

**Time complexity (samay) kya hai?** O(n): har mark ke liye ek round. 10^5 marks ke liye ye har language me tez hai.

**Space complexity kya hai?** Theek kiye program ke liye O(1), kyunki har mark joda aur bhula diya jaata hai. Brute ek list rakhta hai, isliye wo O(n) hai.

**Dilchasp observations.**

- Starter ka `n` = 1 wala case bug 1 ko sabse saaf dikhata hai: 0 round, total 0.
- Bug 2 tab chhupta hai jab `total`, `n` ka multiple ho. Bug 1 sirf tab chhupta hai jab aakhri mark 0 ho, kyunki tab khoya hua mark kuch nahi jodta. Achhe tests dono chhupne ki jagah tod dete hain.
- Tests 0.125 jaise exact ties se bachte hain, jahan languages alag jawab tak round kar sakti hain.

**Aam galtiyan.**

- Sirf ek bug theek karke ruk jaana.
- `(double)(total / n)` likhna, jo bahut der se cast karta hai.
- Shuruaat `i = 0` karna aur `i <= n` rakhna, jo ab `n + 1` values padhta hai.
- `cout << average` se bina fixed format ke chhapna, jisse `73.60` ki jagah `73.6` aata hai.

> **Note:** Debug step me har round me `i` aur `total` ko error stream par chhapo. Judge sirf normal output padhta hai, isliye extra lines nuksaan nahi karti, lekin submit se pehle unhe hata do.

**Related problems.** `inclusive-day-span` wahi fence-post idea hai: `a` se `b` tak ginne ke liye `b - a + 1` round chahiye. `snail-climb-days` me loop ko din-ba-din trace karke bina loop ke exact aakhri din dhoondhna hai.

**Interview follow-up.** Agar code na dikhe to is program ko kaise test karoge? Aise inputs chuno jo har ek chhupne ki jagah tode: `n` = 1, decimal average, aisa aakhri mark jo 0 nahi hai, aur bada `n`. Testers isi tarah bina ek bhi line padhe bugs dhoondhte hain.

**1 se shuru hone wale aur `n` round chalne wale loop ko `i <= n` chahiye, aur average ko result rakhne se pehle decimal division chahiye.**
