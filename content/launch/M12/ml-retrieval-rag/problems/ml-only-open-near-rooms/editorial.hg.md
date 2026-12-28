## Samasya

**Sirf sawaal ke paas ke kuch kamron ke notes mein search karo, aur naapo ki kitna padha gaya aur kitna chhoot gaya.**

```text
Input         Output
1             2 1 0 1
5 2 3 2 1 2   0 0 -1 -1
0 0           0.200000 0.250000
1 3
6 0
9 1
5 0
0 1
8 0
4 9
3 0
4 6
```

(5, 0) wala note 4 sawaal (3, 0) ke sabse paas hai, par wo kamre 1 mein rehta hai. Sirf kamra 0 khula, isliye catch 2 mein se 1 hai.

## Samasya samjho

- Kamra note ke hisaab se tay hota hai, sawaal ke nahi: paas ka note kahin aur reh sakta hai.
- Khula hua khaali kamra bhi `probe` mein se ek chunaav le leta hai.
- Catch `k` se divide hota hai, kam notes diye gaye hon tab bhi.

> **Note:** Saare gaps whole numbers hain, isliye barabar matlab sach mein barabar, aur round karne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek line par paanch notes

Notes 1, 2, 6, 7, 13 par hain aur kamre 2 aur 9 par, `probe` 1 aur `k` 2. 1 aur 2 wale notes kamre 0 mein hain, baaki kamre 1 mein. 5 wala sawaal kamra 0 kholta hai (gap 9 banaam 16). Use 2 aur 1 wale notes milte hain, jabki true notes 6 aur 7 par hain. Catch 0 hai.

**Kyun ye example?** Paanch mein se do notes padhe gaye aur sahi wala ek bhi nahi mila. Sawaal ke paas ka border is search ka kamzor hissa hai.

### Brute force

Har kamre ki ek list rakho aur sawaalon aur notes par loop chalao. 4000 notes, 300 sawaal aur 16 numbers par ye ek case mein 19 million chhote kadam hain, aur ek test mein aise 3 case ho sakte hain: seedhe Python mein bahut dheema.

### Optimal

Gap ko squares ke do sums minus product ka double likho; phir ek matrix product poori table bana deta hai. Khule kamron ki table ko notes ke kamron ke kram mein padho, to pata chalta hai kaunse notes padhe gaye. Baaki ko bahut bade gap ke peeche chhupao aur sort karo. Khule kamre ka true note hamesha diye gaye `k` mein hota hai, isliye catch bas khule kamre wale true notes ginta hai.

## Code likho

Input padho, `near_rooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · n · (d + log n) + n · r · d) hai aur extra space O(q · n) hai.

Aam galti: `k` se kam notes padhe gaye hon to list ko band kamron ke notes se bhar dena.

**Kam kamre search ko tez karte hain, aur catch uski keemat batata hai.**
