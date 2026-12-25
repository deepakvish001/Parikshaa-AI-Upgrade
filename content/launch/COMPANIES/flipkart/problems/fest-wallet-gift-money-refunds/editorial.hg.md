## Samasya

**Cash aur gift money wala wallet likho jo saat tarah ke commands ka jawab de, part refunds samet.**

```text
Input         Output
8             OK
OPEN 7        OK
GIFT 7 50     OK
ADD 7 200     OK 50 30
PAY 1 7 80    OK 10 30
REFUND 1 40   200 10
BALANCE 7     ERR NO_USER
SEND 7 9 10   ERR LOW_BALANCE
PAY 2 7 500
```

User 7 ke paas 50 gift aur 200 cash hai. 80 ka payment pehle gift leta hai, to 50 gift aur 30 cash lagte hain. 40 ka refund ulte kram me chalta hai: 30 cash, phir 10 gift. Balance 200 cash aur 10 gift ho jaata hai. User 9 hai hi nahi, aur 500 user 7 ke paise se zyada hai.

## Samasya samjho

- User `OPEN` ke baad hi maana jaata hai.
- Payment ka apna record rehta hai, kyunki refunds use uske number se maangte hain.
- Har command ek line print karta hai, aur fail hua command kuch nahi badalta.

> **Note:** Dono kram ulte hain: pay karte waqt gift pehle jaata hai, refund me cash pehle lautta hai.

## Hal tak pahuncho

### Example 1: ek payment ke do refunds

User ke paas 30 gift aur 30 cash hai aur wo 50 pay karta hai: 30 gift aur 20 cash. 15 ka refund 15 cash lautata hai, to payment me 5 cash aur 30 gift bache. Phir 10 ka refund wo 5 cash aur 5 gift lautata hai. Ab payment me 25 gift bacha hai, to 26 ka refund fail hota hai.

**Kyun ye example?** Doosra refund ek hi command me cash se gift par pahunchta hai, jo payment par sirf ek flag rakhne se nahi ban sakta.

### Brute force

Sirf paise ke badlavon ki list rakho aur jab balance chahiye tab jodo. 30000 commands par ye karodon steps hain, bahut slow.

### Optimal

Do maps rakho. Pehla har user ka cash aur gift money deta hai. Doosra har safal payment ke liye user aur wo cash aur gift hisse jo abhi wapas nahi hue. Har command pehle table ke kram me errors jaanchta hai, uske baad hi numbers badalta hai. Payment me `g = min(a, gift)` aur `c = a - g`. Refund me `c = min(a, cash)` (cash hisse se) aur `g = a - c`.

## Code likho

Input padho, `pay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-wallet-gift-money-refunds-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: balance jaanchne se pehle payment number likh dena, jisse fail hua payment us number ko hamesha ke liye rok deta hai.

**Pehle saare errors jaancho, state baad me badlo, aur har record me wahi rakho jo baad ka command poochhega.**
