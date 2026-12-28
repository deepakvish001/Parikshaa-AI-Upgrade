## Samasya

**Har fit kiye mixture ke free numbers gino, har ek par log(n) ki keemat lagao, aur sabse chhote total wala model chuno.**

```text
Input                 Output
1                     1
100 2 3               3 813.815511
spherical 1 -400.00   11 810.656872
full 2 -380.00        14 823.472383
diag 3 -379.50
```

Do dimensions mein do full groups ke 11 free numbers hain; unki keemat 50.656872 aur misfit 760 milkar baaki dono models se kam hai.

## Samasya samjho

- Weights ka sum 1 hai, isliye sirf `k` - 1 free hain.
- Symmetric `d` by `d` matrix mein `d` · (`d` + 1) / 2 free numbers hain.
- Sirf `tied` shape apni matrix ki keemat ek baar deta hai.

> **Note:** Keemat log(n) ke saath badhti hai, par misfit khud `n` ke saath. Bahut shoppers hon to asli extra group aasani se mil jaata hai, aur jhootha phir bhi mana ho jaata hai.

## Hal tak pahuncho

### Example 1: teen numbers ke liye ek faisla

Maan lo `d` 3, `k` 2 aur `n` 20 hai, to log(n) 2.995732 hai. Weights: 1. Means: 6. Diag 6 jodta hai, kul 13; full 2 · 6 = 12 jodta hai, kul 19. Chhe extra numbers ki keemat 6 · 2.995732 = 17.974394 hai. Isliye jeetne ke liye full model ko log-likelihood 8.987197 se zyada badhani hogi.

**Kyun ye example?** Isse penalty ek seedha sawaal ban jaati hai: kya behtar fit apni keemat ke layak hai?

### Brute force

Har model ke liye covariance matrix ki rows par chalo aur jodo. Sahi hai, par 20,000 models aur 1000 numbers par ye 20 million steps hain, un sums ke liye jinka closed form hai.

### Optimal

Teeno hisse saare models ke liye arrays se nikalo: `k` - 1, `k` · `d`, aur shape se chuna covariance hissa. log(n) se multiply karo, log-likelihood ka do guna ghatao, aur (BIC, free numbers) ke pair se stable order mein sort karo, taaki poori barabari par pehla index jeete.

## Code likho

Input padho, `pick_model` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: Sirf log-likelihood se chunna. Zyada groups par wo lagbhag kabhi kam nahi hoti, isliye hamesha sabse bada model jeetta.

**Jo khud chun sakte ho use gino, phir har free number se keemat lo.**
