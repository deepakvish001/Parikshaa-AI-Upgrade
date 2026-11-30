## Samasya

**Ek deposit `p` rupees, 1 se 10^12 tak. 100000 se neeche rate 3% hai. 100000 se lekar 1000000 se neeche tak 4% hai. 1000000 aur upar 5% hai. Poori rakam ko ek hi rate milta hai. Saal ka interest `p * rate / 100` chhapo, neeche ki taraf poore rupees tak round karke.**

```text
Input:  250000
Output: 10000
```

3 bands hain, isliye ye else-if ladder hai. Ladder chhota hai, par phir bhi 3 cheezein galat ho sakti hain: edge values (theek 1 lakh 3% band me hai ya 4% band me?), rungs ka order, aur jawab ka size. 10^12 rupees ka deposit 5 * 10^10 rupees kamaata hai, aur wo number `int` me fit nahi hota.

## Samasya samjho

**Input.** Ek line me 1 poora number `p`. Starter ne use pehle se ek 64-bit variable me padh liya hai.

- Theek 100000 kis band me hai? **4% band me.** "100000 se lekar" me 100000 shaamil hai.
- Theek 1000000 kis band me hai? **5% band me**, isi wajah se.
- Kya 99999 4% band me hai? **Nahi.** Wo "100000 se neeche" hai, isliye 3%.
- Kya bank rakam ko income tax slabs ki tarah baantta hai? **Nahi.** Poori rakam ko 1 rate milta hai. 250000 ko poore par 4% milta hai.
- Paise ka kya? **Wo chhod diye jaate hain.** 99999 ka 3% hai 2999.97, aur jawab 2999 hai.

**Output.** Ek poora number: rupees me interest, neeche ki taraf round kiya hua.

**Process.** `p` ke band se rate chuno. Guna karo, phir integer division se 100 se bhaag do.

> **Note:** 1 lakh matlab 100000 (5 zero) aur 10 lakh matlab 1000000 (6 zero). Apne code me zero 2 baar gino. Ek gayab zero poora band khiska deta hai.

## Hal tak pahuncho

Chalo 3 bands ek line par banate hain, 2 edges mark karte hain, aur har edge ke dono taraf rakam try karte hain.

**Udaharan 1:** `250000` → `10000`

Kyun ye example? Ye pehla sample hai, aur ye beech wale band me hai. 250000 kam se kam 100000 hai par 1000000 se neeche hai, isliye rate 4% hai. `250000 * 4 / 100 = 10000`.

**Udaharan 2:** `99999` → `2999`

Kyun ye example? Ye doosra sample hai, pehle edge se 1 rupee neeche. Rate 3% hai, aur `99999 * 3 = 299997`. 100 se bhaag dene par wo 2999.97 hai, aur integer division 2999 rakhta hai.

**Udaharan 3:** `100000` → `4000`

Kyun ye example? Ye theek pehle edge par hai. `>=` ke saath ye 4% band me hai, aur interest 4000 hai. `>` wala code ise 3% band me daalta hai aur 3000 chhapta hai.

**Udaharan 4:** `1000000000000` → `50000000000`

Kyun ye example? Ye sabse bada deposit hai. Jawab 5 * 10^10 hai, jo `int` ki lagbhag 2.1 * 10^9 ki limit se bahut upar hai. Jo code interest ko `int` me rakhta hai, wo galat number chhapta hai.

**Observations.**

- Bands overlap nahi karte aur 1 se upar har rakam ko cover karte hain. Isliye ladder ka bilkul 1 rung jeetna chahiye.
- "Kam se kam" wali limits ke liye sabse badi limit pehle check karo. Phir har `else if` sirf upar wali limits se neeche ki rakam dekhta hai.
- `p * rate` zyada se zyada `10^12 * 5` hai, yaani 5 * 10^12. Ye `long long` me aaraam se fit hota hai.
- Positive values ke liye poore numbers ka `p * rate / 100` neeche ki taraf round karta hai, jo bank chahta hai.

### Brute force

Har band ko uske dono ends ke saath likho, jaise bank ke notice board par likha hai, aur 3 alag `if` use karo:

```text
rate ← 0
IF 1 <= p AND p < 100000:       rate ← 3
IF 100000 <= p AND p < 1000000: rate ← 4
IF 1000000 <= p:                rate ← 5
paise ← p * 100 * rate / 100
PRINT paise / 100
```

Har `if` akela khada hai aur dono ends check karta hai, isliye order maayne nahi rakhta. Ye sahi hai, par har limit 2 baar dohrata hai. Ek limit me ek typo, aur 2 bands overlap kar jaate hain ya beech me gap chhod dete hain.

### Optimal

```text
READ p
IF p >= 1000000:   rate ← 5
ELSE IF p >= 100000: rate ← 4
ELSE:              rate ← 3
interest ← p * rate / 100   (64-bit, integer division)
PRINT interest
```

Har limit sirf ek baar likhi hai. Upar se neeche wala ladder "neeche" wala hissa muft me kar deta hai: jab hum `p >= 100000` tak pahunchte hain, humein pehle se pata hai ki `p < 1000000`.

**Ek galat mod: edges par `>`.** `p > 1000000` aur `p > 100000` likhna lagbhag same dikhta hai. Par "100000 se lekar" me 100000 shaamil hai. `>` ke saath 1 lakh 4000 ki jagah 3000 kamaata hai, aur 10 lakh 50000 ki jagah 40000.

**Ek aur galat mod: chhoti limit pehle.** Pehle rung par `if (p >= 100000)` likhna har bade deposit ko bhi pakad leta hai, kyunki 5000000 bhi kam se kam 100000 hai. Pehla true rung jeetta hai, isliye 5% wala rung kabhi nahi aata. 5000000 250000 ki jagah 200000 kamaata hai.

> **Note:** Ladder pehle true rung par ruk jaata hai. "Kam se kam" limits ke liye sabse oonchi limit se neeche jao. "Neeche" limits ke liye sabse chhoti limit se upar jao. Ek ladder me 2 style milana hi bands khone ka tareeka hai.

**Teesra galat mod: `int` jawab.** `int interest = p * rate / 100;` likhna product ko 64 bits me nikalta hai, kyunki `p` 64-bit hai, par phir nateeje ko 32 bits me daba deta hai. `p = 10^12` ke liye asli jawab 50000000000 fit nahi hota, aur ek galat number chhapta hai.

## Code likho

Submit se pehle ye check karo:

- Kya `p` `long long` (C, C++) ya `long` (Java) hai?
- Kya interest bhi 64-bit hai, `int` nahi?
- Kya ladder pehle 1000000 check karta hai, phir 100000?
- Kya dono checks `>=` use karte hain?
- Kya tum rate se guna karne ke baad hi 100 se bhaag dete ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `250000`, par dry-run karte hain.

[[visual:interest-dry-run]]

| Step | p | rate | interest |
|---|---|---|---|
| read | 250000 | – | – |
| tier | 250000 | 4 | – |
| interest | 250000 | 4 | 10000 |
| print | 250000 | 4 | 10000 |

Pehla rung poochhta hai `250000 >= 1000000`, jo false hai. Doosra poochhta hai `250000 >= 100000`, jo true hai, isliye rate 4 hai. Phir `250000 * 4 / 100` 10000 hai.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 2 comparisons, 1 guna aur 1 bhaag. Brute force 2 hisson wale 3 checks karta hai, wo bhi O(1).

**Space complexity kya hai?** O(1): rakam, rate aur jawab.

**Dilchasp observations.**

- Agar tum pehle bhaag do, `p / 100 * rate`, to paise bahut jaldi kho jaate hain. 99999 ke liye wo `999 * 3 = 2997` deta hai, 2999 nahi. Pehle guna, phir bhaag.
- Asli income tax slabs me chalta hai: income ke har hisse ka apna rate. Yahan poori rakam ko ek rate milta hai, jo aasaan hai. Padho ki problem kaunsi kism chahti hai.
- JavaScript me `Number` lagbhag 9 * 10^15 tak poore numbers exact rakhta hai, isliye 5 * 10^12 safe hai.

**Aam galtiyan.**

- Edge par `>=` ki jagah `>`.
- Pehle rung par chhoti limit, jisse ooncha band kabhi nahi aata.
- Deposit ya interest ke liye `int`.
- Rate se guna karne se pehle 100 se bhaag dena.
- 100000 ya 1000000 me ek zero zyada ya kam.

> **Note:** 99999, 100000, 999999 aur 1000000 test karo, jo dono edges ke dono taraf hain, phir sabse bada deposit 10^12. Ye 5 values upar ki list ki har galti pakad leti hain.

**Related problems.** `roman-digit-value` `switch` ke saath exact values par ek decision hai. `time-gap-minutes` times ko minutes me badalta hai aur phir tay karta hai ki end agle din hai ya nahi.

**Interview follow-up.** Agar bank slab-wise deta: pehle 1 lakh par 3%, 1 lakh se 10 lakh wale hisse par 4%, aur baaki par 5%? Tum 3 tukde jodoge, har tukde ke liye `p` aur us limit me se chhota lekar. 250000 ke liye try karo: jawab `3000 + 6000 = 9000` hai.

**"Kam se kam" limits wale bands ke liye sabse oonchi limit se neeche `>=` ke saath ladder banao, bhaag se pehle guna karo, aur paise ko 64 bits me rakho.**
