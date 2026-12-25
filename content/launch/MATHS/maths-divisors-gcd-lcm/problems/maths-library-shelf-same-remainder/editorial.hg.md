## Samasya

**Books ke har hisse ke liye sabse bada d nikalo jo uske saare codes ko same remainder de.**

```text
Input           Output
5 4             6
5 11 17 41 44   6
1 3             3
1 4             0
3 5
2 2
```

Codes 5, 11 aur 17 me fark 6 aur 6 hai, to d = 6. 17, 41 aur 44 me fark 24 aur 3 hai, to d = 3.

## Samasya samjho

- Ek sawaal position `l` se `r` tak ki books leta hai.
- Divisor d tab chalta hai jab har code same remainder de.
- Har d chale to jawab 0 hai.

> **Note:** Codes upar ya neeche ja sakte hain, isliye difference ka size lo.

## Hal tak pahuncho

### Example 1: aakhir me ek alag book

Codes 10, 20, 30 aur 45 lo. Differences 10, 10 aur 15 hain. Pehli teen books ka GCD 10 hai. Aakhri book jodne par 10 aur 15 ka GCD 5 milta hai. Check karo: 10, 20, 30, 45 sab 5 se remainder 0 dete hain.

**Kyun ye example?** Isse dikhta hai ki ek book poore hisse ka jawab chhota kar sakti hai.

### Brute force

Har sawaal ke liye hisse ki saari books par jao. Lambe hisson par 40000 sawaal matlab ek billion se zyada steps.

### Optimal

Do codes d se same remainder tabhi dete hain jab d unke difference ko divide kare. Agar d padosiyon ke har difference ko divide karta hai, to hisse ke har difference ko karta hai, kyunki aisa har difference padosi differences ka jod hai. To jawab padosi differences ka GCD hai. Barabar codes ka GCD 0 hai, jo niyam se mel khaata hai. Bahut saare hisson ka jawab dene ko 1, 2, 4, 8 aur aage ki length ke har block ka GCD rakho. Har hissa do blocks se dhak jaata hai jo overlap kar sakte hain. Overlap se nuksaan nahi, kyunki ek value do baar lene se GCD nahi badalta.

## Code likho

Input padho, `sameRemainder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-shelf-same-remai-run]]

Time complexity O((n + q) log n + n log V) hai aur extra space O(n log n) hai.

Aam galti: seedha codes ka GCD lena. Usse sirf wo divisors milte hain jo remainder 0 dete hain.

**Same remainder matlab d differences ko divide karta hai.**
