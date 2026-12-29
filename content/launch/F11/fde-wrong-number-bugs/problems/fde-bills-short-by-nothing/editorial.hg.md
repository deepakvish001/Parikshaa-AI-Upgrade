## Samasya

**Theek wahi bills list karo jo nahi milte, aur aise jod do jin par bank bhi sign kare.**

```text
Input
1
{"bills": [{"no": 201, "lines": [{"item": "bun", "qty": "2", "rate": "40.50"}, {"item": "khari", "qty": "0.500", "rate": "180"}], "paid": [{"by": "upi", "amount": "171.00"}]}, {"no": 202, "lines": [{"item": "rusk", "qty": "0.250", "rate": "99"}], "paid": [{"by": "cash", "amount": "20"}]}]}

Output
{"by": {"cash": 2000, "upi": 17100}, "due": 19600, "open": [{"no": 202, "short": 500}], "paid": 19100}
```

Rupaye ka aadha aur chauthai float mein exact hota hai, isliye toota hua program ye shaam sahi nikaalta hai: 171.00 diya gaya, aur 24.75 cash mein 25 rupaye ban jaata hai jisme 5 kam hain.

## Samasya samjho

- Ek paisa kam hona asli fark hai, aur ek paise se kam fark hota hi nahi.
- Rounding do jagah hoti hai: har line paise tak, aur cash wale bill rupaye tak.
- `short` zero se neeche ho sakta hai: tab dukaan ko customer ko lautana hai.

> **Note:** Float zyadatar daam sirf lagbhag rakhta hai. 10.20 aur 19.90 dono baal bhar alag hain, aur unka jod bhi. Yahi baal bhar `==` ka faisla karta hai.

## Hal tak pahuncho

### Example 1: 10 paise wale teen bun

Float mein 0.10 + 0.20 0.30000000000000004 hai, aur 0.30 ka due thoda kam. Bill open kehlaata hai aur uska fark, poore paise tak kaatkar, 0 hai. Paise mein 10 + 20 = 30 hai, aur bill band.

**Kyun ye example?** Ye sabse chhota bill hai jisme kuch bhi kam nahi aur phir bhi list mein hai.

### Brute force

Shuru se ant tak rupaye ke exact fractions lo aur sirf wahin round karo jahan niyam kehte hain. Ye sahi hai, aur dheema sirf bahut zyada bills par.

### Optimal

Text se hi paisa poore paise mein aur `qty` poore gram mein padho. Line hai gram guna paise divide 1000, poore numbers se round ki hui taaki aadha upar jaaye. Uske baad sirf jod hain aur ek sachcha `!=`.

## Code likho

Input padho, `close_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case, for n lines and payments hai aur extra space O(n) hai.

Aam galti: Float rakhkar chhota fark maaf kar dena. Jhoothi shikayatein ruk jaati hain, par jis bill mein ek paisa kam hai wo bhi gayab ho jaata hai, aur aadhe paise wali lines phir bhi galat rehti hain.

**Paisa gina jaata hai, naapa nahi: poore numbers lo.**
